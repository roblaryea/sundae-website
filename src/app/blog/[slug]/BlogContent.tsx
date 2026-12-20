'use client';

import { useEffect, useRef } from 'react';
import { guideLabels } from '../../resources/GuideSearch';
import type { WebsiteLocale } from '@/lib/i18n';
import Link from 'next/link';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

export function BlogContent({ content, locale }: { content: string; locale: WebsiteLocale }) {
  const body = useRef<HTMLDivElement>(null);
  const progress = useRef<HTMLDivElement>(null);
  const sections = content.split(/\r?\n/).flatMap((line, index) => {
    const heading = line.match(/^##\s+(.+)$/);
    return heading ? [{ id: 'section-' + (index + 1), text: heading[1].replace(/[*_`]/g, '') }] : [];
  });
  const label = guideLabels(locale).contents;

  useEffect(() => {
    const article = body.current;
    const bar = progress.current;
    if (!article || !bar) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const { top, height } = article.getBoundingClientRect();
      const fraction = (96 - top) / Math.max(height - window.innerHeight + 96, 1);
      bar.style.transform = 'scaleX(' + Math.max(0, Math.min(1, fraction)) + ')';
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    const resize = new ResizeObserver(schedule);
    resize.observe(article);
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [content]);

  const list = (
    <ol className="mt-4 list-decimal space-y-2 ps-6 text-sm leading-relaxed text-[var(--text-supporting)] marker:text-[var(--text-warm)]">
      {sections.map(section => <li key={section.id}>
        <a href={'#' + section.id} className="inline-flex items-center py-1 hover:text-[var(--text-warm)] hover:underline">{section.text}</a>
      </li>)}
    </ol>
  );

  return (
    <div className="mx-auto max-w-[72ch]">
      <div ref={progress} aria-hidden style={{ transform: "scaleX(0)" }} className="pointer-events-none fixed inset-x-0 top-0 z-[100] h-[3px] origin-left bg-[var(--accent-warm)] rtl:origin-right" />
      {sections.length > 1 && <details className="mb-10 border-y border-[var(--border-emphasis)] py-4">
        <summary className="cursor-pointer py-2 text-base font-semibold text-[var(--text-primary)]">{label} · {new Intl.NumberFormat(locale).format(sections.length)}</summary>
        {list}
      </details>}
      <div ref={body} className="prose prose-lg max-w-none [overflow-wrap:anywhere]">
        <ReactMarkdown
          remarkPlugins={[remarkGfm]}
          components={{
            h2: ({ children, node }) => (
              <h2 id={'section-' + node?.position?.start.line} className="mt-12 mb-5 scroll-mt-28 font-display text-[clamp(1.65rem,3vw,2.3rem)] leading-tight text-[var(--text-primary)]">
                {children}
              </h2>
            ),
            h3: ({ children }) => (
              <h3 className="mt-8 mb-4 font-display text-2xl leading-tight text-[var(--text-primary)]">
                {children}
              </h3>
            ),
            h4: ({ children }) => (
              <h4 className="text-lg font-semibold text-[var(--text-primary)] mt-6 mb-3">
                {children}
              </h4>
            ),
            p: ({ children }) => (
              <p className="mb-6 text-[1.0625rem] leading-[1.8] text-[var(--text-secondary)] sm:text-lg sm:leading-[1.8]">
                {children}
              </p>
            ),
            strong: ({ children }) => (
              <strong className="text-[var(--text-primary)] font-semibold">{children}</strong>
            ),
            em: ({ children }) => (
              <em className="text-[var(--text-supporting)] italic">{children}</em>
            ),
            a: ({ href, children }) => {
              const className = 'text-[var(--text-warm)] hover:text-[var(--text-primary)] underline underline-offset-2 transition-colors';

              if (href?.startsWith('/')) {
                return <Link href={href} className={className}>{children}</Link>;
              }

              return (
                <a href={href} className={className} target="_blank" rel="noopener noreferrer">
                  {children}
                </a>
              );
            },
            ul: ({ children }) => (
              <ul className="list-disc list-outside ps-6 mb-6 space-y-2 text-[var(--text-secondary)]">
                {children}
              </ul>
            ),
            ol: ({ children }) => (
              <ol className="list-decimal list-outside ps-6 mb-6 space-y-2 text-[var(--text-secondary)]">
                {children}
              </ol>
            ),
            li: ({ children }) => (
              <li className="text-[1.0625rem] leading-relaxed text-[var(--text-secondary)] sm:text-lg sm:leading-[1.8]">{children}</li>
            ),
            blockquote: ({ children }) => (
              <blockquote className="border-s-4 border-[#FF5C4D]/50 ps-6 my-6 italic text-[var(--text-supporting)]">
                {children}
              </blockquote>
            ),
            hr: () => (
              <hr className="my-10 border-[var(--border-default)]" />
            ),
            table: ({ children }) => (
              <div className="overflow-x-auto my-8 rounded-lg border border-[var(--border-default)]">
                <table className="w-full text-sm">
                  {children}
                </table>
              </div>
            ),
            thead: ({ children }) => (
              <thead className="bg-[var(--surface-subtle)] border-b border-[var(--border-default)]">
                {children}
              </thead>
            ),
            tbody: ({ children }) => (
              <tbody className="divide-y divide-[var(--border-default)]">{children}</tbody>
            ),
            tr: ({ children }) => (
              <tr className="hover:bg-white/[0.02] transition-colors">{children}</tr>
            ),
            th: ({ children }) => (
              <th className="px-4 py-3 text-start font-semibold text-[var(--text-primary)] whitespace-nowrap">
                {children}
              </th>
            ),
            td: ({ children }) => (
              <td className="px-4 py-3 text-[var(--text-secondary)]">
                {children}
              </td>
            ),
            code: ({ children, className }) => {
              const isInline = !className;
              if (isInline) {
                return (
                  <code className="bg-[var(--surface-subtle)] text-[var(--text-warm)] px-1.5 py-0.5 rounded text-sm font-mono">
                    {children}
                  </code>
                );
              }
              return (
                <code className={`${className} block bg-[var(--surface-subtle)] rounded-lg p-4 overflow-x-auto text-sm font-mono text-[var(--text-secondary)]`}>
                  {children}
                </code>
              );
            },
            pre: ({ children }) => (
              <pre className="bg-[var(--surface-subtle)] rounded-lg p-4 overflow-x-auto my-6 border border-[var(--border-default)]">
                {children}
              </pre>
            ),
          }}
        >
          {content}
        </ReactMarkdown>
      </div>
    </div>
  );
}
