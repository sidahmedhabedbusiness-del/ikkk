import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { SearchX } from 'lucide-react';
import type { LandingPage } from '../../core/types/models';
import { pageService } from '../../core/services/pageService';
import { billingService } from '../../core/services/billingService';
import { PageRenderer } from '../builder/renderer/PageRenderer';
import { Logo } from '../../shared/components/Logo';
import { Button, Spinner } from '../../shared/components/ui';

/** عرض الصفحة المنشورة على الرابط العام /p/:slug */
export default function PublicPage() {
  const { slug } = useParams<{ slug: string }>();
  const [page, setPage] = useState<LandingPage | null>(null);
  const [loading, setLoading] = useState(true);
  const [showBadge, setShowBadge] = useState(false);

  useEffect(() => {
    let alive = true;
    pageService.getPublicBySlug(slug!).then(async (p) => {
      if (!alive) return;
      setPage(p);
      setLoading(false);
      // شارة «إطلاق» تظهر على صفحات الباقة المجانية فقط
      if (p) setShowBadge(billingService.planOf(p.ownerId) === 'free');
      // عداد مشاهدات مبسّط (مرة واحدة لكل جلسة متصفح)
      if (p && !sessionStorage.getItem(`itlaq:viewed:${p.id}`)) {
        sessionStorage.setItem(`itlaq:viewed:${p.id}`, '1');
        await pageService.bumpViews(p.id);
      }
    });
    return () => {
      alive = false;
    };
  }, [slug]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-white">
        <Spinner className="size-8 text-primary-600" />
      </div>
    );
  }

  if (!page) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-paper px-6 text-center">
        <SearchX className="size-12 text-ink-300" />
        <h1 className="font-display text-2xl font-black text-ink-900">الصفحة غير متاحة</h1>
        <p className="max-w-sm text-sm leading-relaxed text-ink-500">
          هذا الرابط لا يشير إلى صفحة منشورة — ربما أُلغي نشرها أو تغيّر رابطها.
        </p>
        <Link to="/">
          <Button variant="dark">انشئ صفحتك الخاصة</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen" dir="rtl">
      <PageRenderer page={page} />
      {showBadge && (
        <Link
          to="/"
          className="fixed bottom-4 start-4 z-50 flex items-center gap-2 rounded-full bg-ink-950/85 py-1.5 pe-3.5 ps-1.5 text-white shadow-xl backdrop-blur transition hover:bg-ink-950"
        >
          <Logo size="sm" withText={false} />
          <span className="text-[11px] font-bold">صُنعت بـ إطلاق — أنشئ صفحتك مجانًا</span>
        </Link>
      )}
    </div>
  );
}
