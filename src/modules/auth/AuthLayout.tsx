import { Link } from 'react-router-dom';
import type { ReactNode } from 'react';
import { APP_TAGLINE } from '../../core/config/app';
import { Logo } from '../../shared/components/Logo';

/** هيكل صفحات المصادقة: نموذج + لفتة تعريفية */
export function AuthLayout({
  title,
  subtitle,
  children,
  footer,
}: {
  title: string;
  subtitle: string;
  children: ReactNode;
  footer: ReactNode;
}) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      {/* نموذج */}
      <div className="flex items-center justify-center bg-paper px-5 py-10">
        <div className="w-full max-w-md">
          <Link to="/" className="mb-10 inline-block">
            <Logo />
          </Link>
          <h1 className="font-display text-3xl font-black text-ink-900">{title}</h1>
          <p className="mb-8 mt-2 text-sm leading-relaxed text-ink-500">{subtitle}</p>
          {children}
          <div className="mt-8 text-center text-sm text-ink-500">{footer}</div>
        </div>
      </div>

      {/* لفتة */}
      <div className="relative hidden overflow-hidden lg:block">
        <img src="/images/auth-side.jpg" alt="" className="absolute inset-0 size-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/60 to-ink-950/20" />
        <div className="relative flex h-full flex-col justify-end p-12">
          <span className="mb-5 w-fit rounded-full border border-white/25 bg-white/10 px-3.5 py-1.5 text-xs font-bold text-white backdrop-blur">
            {APP_TAGLINE}
          </span>
          <p className="max-w-md font-display text-3xl font-black leading-snug text-white">
            «أطلقنا حملتنا الأولى في ليلة واحدة. لم أتخيل أن الأمر بهذه البساطة.»
          </p>
          <div className="mt-6 flex items-center gap-3">
            <span className="flex size-11 items-center justify-center rounded-full bg-primary-500 font-display text-sm font-black text-white">
              ل
            </span>
            <div>
              <p className="text-sm font-black text-white">ليلى المطيري</p>
              <p className="text-xs text-white/60">مؤسسة متجر ياسمين</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
