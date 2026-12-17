import type { WebsiteLocale } from '@/lib/i18n';
import { Search, X } from 'lucide-react';

const labels: Record<WebsiteLocale, [search: string, clear: string, noResults: string, contents: string, link: string]> = {
  en: ['Search', 'Clear', 'No matches found', 'In this article', 'Link'],
  ar: ['بحث', 'مسح', 'لا توجد نتائج', 'في هذا المقال', 'رابط'],
  fr: ['Rechercher', 'Effacer', 'Aucun résultat', 'Dans cet article', 'Lien'],
  es: ['Buscar', 'Borrar', 'Sin resultados', 'En este artículo', 'Enlace'],
  de: ['Suchen', 'Löschen', 'Keine Treffer', 'In diesem Artikel', 'Link'],
  nl: ['Zoeken', 'Wissen', 'Geen resultaten', 'In dit artikel', 'Link'],
  pt: ['Buscar', 'Limpar', 'Nenhum resultado', 'Neste artigo', 'Link'],
  hi: ['खोजें', 'साफ़ करें', 'कोई परिणाम नहीं', 'इस लेख में', 'लिंक'],
  ur: ['تلاش کریں', 'صاف کریں', 'کوئی نتیجہ نہیں ملا', 'اس مضمون میں', 'لنک'],
  it: ['Cerca', 'Cancella', 'Nessun risultato', 'In questo articolo', 'Link'],
  pl: ['Szukaj', 'Wyczyść', 'Brak wyników', 'W tym artykule', 'Odnośnik'],
  tr: ['Ara', 'Temizle', 'Sonuç bulunamadı', 'Bu makalede', 'Bağlantı'],
  'zh-Hans': ['搜索', '清除', '未找到结果', '本文目录', '链接'],
  ja: ['検索', 'クリア', '検索結果がありません', 'この記事の内容', 'リンク'],
  ko: ['검색', '지우기', '검색 결과가 없습니다', '이 글의 내용', '링크'],
  id: ['Cari', 'Hapus', 'Tidak ada hasil', 'Dalam artikel ini', 'Tautan'],
  vi: ['Tìm kiếm', 'Xóa', 'Không tìm thấy kết quả', 'Trong bài viết này', 'Liên kết'],
  ro: ['Caută', 'Șterge', 'Niciun rezultat', 'În acest articol', 'Link'],
  sv: ['Sök', 'Rensa', 'Inga träffar', 'I den här artikeln', 'Länk'],
  bn: ['খুঁজুন', 'মুছুন', 'কোনো ফলাফল পাওয়া যায়নি', 'এই নিবন্ধে', 'লিঙ্ক'],
  th: ['ค้นหา', 'ล้าง', 'ไม่พบผลลัพธ์', 'ในบทความนี้', 'ลิงก์'],
  ms: ['Cari', 'Kosongkan', 'Tiada hasil', 'Dalam artikel ini', 'Pautan'],
};

export function guideLabels(locale: WebsiteLocale) {
  const [search, clear, noResults, contents, link] = labels[locale as keyof typeof labels];
  return { search, clear, noResults, contents, link };
}

export function matchTerms(query: string, locale: WebsiteLocale) {
  const normalize = (text: string) => text.normalize('NFKC').toLocaleLowerCase(locale);
  const terms = normalize(query).split(/\s+/).filter(Boolean);
  return (...fields: string[]) => {
    if (!terms.length) return true;
    const text = normalize(fields.join(' '));
    return terms.every(term => text.includes(term));
  };
}

interface SearchProps {
  locale: WebsiteLocale;
  value: string;
  onChange: (value: string) => void;
  scope: string;
}

export function GuideSearch({ locale, value, onChange, scope }: SearchProps) {
  const copy = guideLabels(locale);
  return (
    <div role="search" className="flex w-full items-center gap-3 rounded-lg border border-[var(--border-emphasis)] bg-[var(--surface-raised)] px-4 text-[var(--text-primary)] focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-[var(--accent-warm)]">
      <Search aria-hidden size={19} className="shrink-0 text-[var(--text-supporting)]" />
      <input type="search" value={value} onChange={event => onChange(event.target.value)}
        aria-label={copy.search + ' · ' + scope} placeholder={copy.search + ' · ' + scope}
        className="h-14 min-w-0 flex-1 bg-transparent text-base outline-none! shadow-none! placeholder:text-[var(--text-supporting)] [&::-webkit-search-cancel-button]:hidden" />
      {value && <button type="button" aria-label={copy.clear}
        onClick={event => {
          event.currentTarget.parentElement?.querySelector('input')?.focus();
          onChange('');
        }} className="-me-3 inline-flex size-11 shrink-0 items-center justify-center rounded-md hover:bg-[var(--surface-hover)]">
        <X size={18} aria-hidden />
      </button>}
    </div>
  );
}
