'use client';

import { use, useState, FormEvent } from 'react';
import Image from 'next/image';
import styles from '@/styles/company.module.css';
import { ArrowUpRight, ShieldCheck } from 'lucide-react';
import Link from 'next/link';
import { FormField } from '@/components/auth/FormField';
import { useWebsiteI18n } from '@/components/i18n/LocaleProvider';
import { getLocalizedPathname, type RequiredEnglishLocalizedRecord } from '@/lib/i18n';
import { APP_URL, SIGNIN_URL, appAuthUrl } from '@/lib/urls';
import { getAccessRequestCopy } from '@/lib/accessRequestCopy';
import { accessRequestUrl } from '@/lib/accessRequestUrl';
import { getGeneratedLocalCopy } from '@/lib/generatedLocalCopy'
import { generatedLocalCopy } from '@/generated-locales/app_sign_in_page'

/* ---------------------------------------------------------------
 Feature flags - flip when backend / SSO is ready
 --------------------------------------------------------------- */
const ENABLE_SSO = false;
// TODO: When a real auth API exists, set this to the endpoint URL
// and remove the redirect-to-app fallback in handleSubmit.
const AUTH_API_URL: string | null = null;

const localizedShellCopy: RequiredEnglishLocalizedRecord<
 {
  homeLabel: string;
  productShotAlt: string;
  ssoDivider: string;
  redirectedToApp: string;
  trustNote: string;
 }
> = {
 en: {
  homeLabel: 'Sundae home',
  productShotAlt: 'Sundae Core dashboard',
  ssoDivider: 'or',
  redirectedToApp: "You'll be redirected to",
  trustNote: "This is Sundae's official app domain. Check for the padlock in your browser before entering your password.",
 },
 ar: {
  homeLabel: 'الصفحة الرئيسية لـ Sundae',
  productShotAlt: 'لوحة تحكم Sundae Core',
  ssoDivider: 'أو',
  redirectedToApp: 'سيتم تحويلك إلى',
  trustNote: 'هذا هو نطاق تطبيق Sundae الرسمي. تحقّق من رمز القفل في متصفّحك قبل إدخال كلمة المرور.',
 },
 fr: {
  homeLabel: 'Accueil Sundae',
  productShotAlt: 'Tableau de bord Sundae Core',
  ssoDivider: 'ou',
  redirectedToApp: 'Vous serez redirigé vers',
  trustNote: "C’est le domaine officiel de l’application Sundae. Vérifiez le cadenas dans votre navigateur avant de saisir votre mot de passe.",
 },
 es: {
  homeLabel: 'Inicio de Sundae',
  productShotAlt: 'Panel de Sundae Core',
  ssoDivider: 'o',
  redirectedToApp: 'Serás redirigido a',
  trustNote: 'Este es el dominio oficial de la aplicación de Sundae. Comprueba el candado en tu navegador antes de introducir tu contraseña.',
 },
};

/* ---------------------------------------------------------------
 Helpers
 --------------------------------------------------------------- */
/* ---------------------------------------------------------------
 Page
 --------------------------------------------------------------- */
export default function SignInPage({ searchParams }: {
 searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
 const params = use(searchParams);
 const signInUrl = appAuthUrl(SIGNIN_URL, params.returnUrl);
 const { messages, locale } = useWebsiteI18n();
 const copy = messages.pages.signIn;
 const accessCopy = getAccessRequestCopy(locale);
 const signUpUrl = accessRequestUrl(params.returnUrl, locale);
 const shellCopy = localizedShellCopy[locale as keyof typeof localizedShellCopy] ?? getGeneratedLocalCopy(localizedShellCopy, generatedLocalCopy.localizedShellCopy, locale) ?? localizedShellCopy.en;
 const [email, setEmail] = useState('');
 const [password, setPassword] = useState('');
 const [remember, setRemember] = useState(false);
 const [isLoading, setIsLoading] = useState(false);
 const [formError, setFormError] = useState('');
 const [fieldErrors, setFieldErrors] = useState<{ email?: string; password?: string }>({});

 const hasAuth = AUTH_API_URL !== null;

 /* ---- Client-side validation ---- */
 function validate(): boolean {
 const errors: typeof fieldErrors = {};
 if (!email.trim()) {
 errors.email = copy.emailRequired;
 } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
 errors.email = copy.emailInvalid;
 }
 if (hasAuth) {
 if (!password) {
 errors.password = copy.passwordRequired;
 } else if (password.length < 6) {
 errors.password = copy.passwordMin;
 }
 }
 setFieldErrors(errors);
 return Object.keys(errors).length === 0;
 }

 /* ---- Submit ---- */
async function handleSubmit(e: FormEvent) {
 e.preventDefault();
 setFormError('');
 if (!hasAuth) {
 window.location.href = signInUrl;
 return;
 }
 if (!validate()) return;
 setIsLoading(true);

 try {
 // Real auth endpoint - POST credentials, handle token/session
 const res = await fetch(AUTH_API_URL, {
 method: 'POST',
 headers: { 'Content-Type': 'application/json' },
 body: JSON.stringify({ email, password, remember }),
 });
 if (!res.ok) {
 const data = await res.json().catch(() => null);
 throw new Error(data?.message || copy.invalidCredentials);
 }
 // On success: redirect to the app dashboard
 window.location.href = `${APP_URL}/dashboard`;
 } catch (err) {
 setFormError(err instanceof Error ? err.message : copy.genericError);
 setIsLoading(false);
 }
 }

 const local = (path: string) => getLocalizedPathname(path, locale);
 const primary = "inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-xl bg-[#ff7964] px-6 py-3 text-center text-base font-semibold text-[#191612] hover:bg-[#ff947f] disabled:opacity-50";

 return (
   <div className={styles.page}>
     <div className={styles.opening}>
       <div className="mx-auto w-full max-w-lg">
         <h1 className="font-display">{copy.headingTitle}</h1>
         {/* SSO buttons (feature-flagged) */}
         {ENABLE_SSO && (
         <div className="space-y-3 mb-6">
         <button
         type="button"
         className="w-full flex items-center justify-center gap-3 px-4 py-3 rounded-xl border-2 border-[var(--border-default)] bg-[var(--navy-deep)] text-sm font-medium text-[var(--text-secondary)] hover:bg-[var(--surface-faint)] transition-colors"
         >
         <GoogleIcon />
         {copy.ssoGoogle}
         </button>
         <button
         type="button"
         className="w-full flex items-center justify-center gap-3 px-4 py-3 rounded-xl border-2 border-[var(--border-default)] bg-[var(--navy-deep)] text-sm font-medium text-[var(--text-secondary)] hover:bg-[var(--surface-faint)] transition-colors"
         >
         <MicrosoftIcon />
         {copy.ssoMicrosoft}
         </button>

         {/* Divider */}
         <div className="relative py-2">
         <div className="absolute inset-0 flex items-center">
         <div className="w-full border-t border-[var(--border-default)]" />
         </div>
         <div className="relative flex justify-center">
         <span className="bg-[var(--navy-deep)] px-3 text-xs text-[var(--text-muted)] uppercase tracking-wider">
         {shellCopy.ssoDivider}
         </span>
         </div>
         </div>
         </div>
         )}

         {/* Form error */}
         {formError && (
         <div
         className="mb-4 px-4 py-3 rounded-xl bg-red-500/10 border border-red-500/30 text-sm text-red-400"
         role="alert"
         >
         {formError}
         </div>
         )}

         {/* Form */}
         {hasAuth ? (
         <form onSubmit={handleSubmit} noValidate className="space-y-5">
         <FormField
         id="email"
          label={copy.emailLabel}
         type="email"
          placeholder={copy.emailPlaceholder}
         value={email}
         onChange={(e) => {
         setEmail(e.target.value);
         if (fieldErrors.email) setFieldErrors((prev) => ({ ...prev, email: undefined }));
         if (formError) setFormError('');
         }}
         error={fieldErrors.email}
         disabled={isLoading}
         autoComplete="email"
         required
         />

         <div>
         <FormField
         id="password"
          label={copy.passwordLabel}
         type="password"
          placeholder={copy.passwordPlaceholder}
         value={password}
         onChange={(e) => {
         setPassword(e.target.value);
         if (fieldErrors.password) setFieldErrors((prev) => ({ ...prev, password: undefined }));
         if (formError) setFormError('');
         }}
         error={fieldErrors.password}
         disabled={isLoading}
         autoComplete="current-password"
         required
         />
         </div>

         <div className="flex items-center justify-between">
         <label className="flex items-center gap-2 cursor-pointer select-none">
         <input
         type="checkbox"
         checked={remember}
         onChange={(e) => setRemember(e.target.checked)}
         className="w-4 h-4 rounded border-white/[0.1] text-[var(--text-primary)] focus:ring-stone-900/30 bg-[var(--navy-deep)]"
         />
         <span className="text-sm text-[var(--text-supporting)]">{copy.rememberMe}</span>
         </label>
         <a
         href={`${APP_URL}/forgot-password`}
         className="text-sm font-medium text-[var(--text-primary)] hover:text-white/90 transition-colors"
         >
         {copy.forgotPassword}
         </a>
         </div>

         {/* Submit */}
         <button
         type="submit"
         disabled={isLoading}
         className={primary}
         >
         {isLoading ? (
         <>
         <LoadingSpinner />
         {hasAuth ? copy.signingIn : copy.redirecting}
         </>
         ) : (
         hasAuth ? copy.signInButton : copy.continueToApp
         )}
         </button>
         </form>
         ) : (
          <div className="space-y-5">
            <p className="text-base leading-relaxed text-[var(--text-supporting)]">{copy.signInMainAppDescription}</p>
            <a href={signInUrl} className={primary}>
              {copy.continueToApp}<ArrowUpRight aria-hidden size={18} className="shrink-0 rtl:-scale-x-100" />
            </a>
            <p className="flex items-start gap-2 text-sm text-[var(--text-supporting)]">
              <ShieldCheck aria-hidden className="mt-0.5 shrink-0" size={17} />
              <span>{shellCopy.redirectedToApp} <bdi className="font-semibold text-[var(--text-primary)]">{APP_URL}</bdi>.</span>
            </p>
          </div>
         )}
         <section className="mt-8 border-y border-[var(--border-default)] py-6" aria-labelledby="new-customer-heading">
           <h2 id="new-customer-heading" className="mb-2 text-xl font-semibold">{copy.noAccount}</h2>
           <p className="mb-4 text-base leading-relaxed text-[var(--text-supporting)]">{accessCopy.description}</p>
           <a href={signUpUrl} className="inline-flex min-h-12 items-center justify-center rounded-xl border border-[var(--border-emphasis)] px-6 py-3 text-base font-semibold hover:bg-[var(--surface-faint)]">{accessCopy.title}</a>
         </section>
         <div className={`${styles.links} text-sm`}>
           <Link href={local('/contact')}>{copy.footerSupport}</Link>
           <Link href={local('/terms')}>{copy.footerTerms}</Link>
           <Link href={local('/privacy')}>{copy.footerPrivacy}</Link>
           <Link href={local('/security')}>{copy.footerSecurity}</Link>
         </div>
       </div>
       <div className={`${styles.photo} hidden lg:block`}>
         <Image src="/images/editorial/dining-candlelit.jpg" fill alt="" sizes="(min-width: 1024px) 500px, 1px" />
       </div>
     </div>
   </div>
 );
}

/* ---------------------------------------------------------------
 Inline SVG Icons (small, not worth a separate file)
 --------------------------------------------------------------- */

function LoadingSpinner() {
 return (
 <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
 <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
 <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
 </svg>
 );
}

function GoogleIcon() {
 return (
 <svg className="w-5 h-5" viewBox="0 0 24 24">
 <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4" />
 <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
 <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
 <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
 </svg>
 );
}

function MicrosoftIcon() {
 return (
 <svg className="w-5 h-5" viewBox="0 0 24 24">
 <rect x="1" y="1" width="10" height="10" fill="#F25022" />
 <rect x="13" y="1" width="10" height="10" fill="#7FBA00" />
 <rect x="1" y="13" width="10" height="10" fill="#00A4EF" />
 <rect x="13" y="13" width="10" height="10" fill="#FFB900" />
 </svg>
 );
}
