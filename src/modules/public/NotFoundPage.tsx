import { Link } from 'react-router-dom';
import { Compass } from 'lucide-react';
import { Button } from '../../shared/components/ui';
import { Logo } from '../../shared/components/Logo';

export default function NotFoundPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-5 bg-paper px-6 text-center">
      <Logo />
      <span className="flex size-16 items-center justify-center rounded-3xl bg-primary-50 text-primary-500">
        <Compass className="size-8" />
      </span>
      <div>
        <h1 className="font-display text-3xl font-black text-ink-900">404 — الصفحة غير موجودة</h1>
        <p className="mt-2 max-w-sm text-sm leading-relaxed text-ink-500">
          يبدو أنك وصلت إلى رابط غير صحيح. لا تقلق، الطريق للعودة سهل.
        </p>
      </div>
      <Link to="/">
        <Button>العودة للصفحة الرئيسية</Button>
      </Link>
    </div>
  );
}
