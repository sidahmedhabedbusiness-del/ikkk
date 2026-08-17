import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Pencil, SearchX } from 'lucide-react';
import type { LandingPage } from '../../core/types/models';
import { pageService } from '../../core/services/pageService';
import { PageRenderer } from './renderer/PageRenderer';
import { Badge, Button, Spinner } from '../../shared/components/ui';

/** معاينة مباشرة كاملة للصفحة (تعمل حتى قبل النشر) */
export default function PreviewPage() {
  const { id } = useParams<{ id: string }>();
  const [page, setPage] = useState<LandingPage | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let alive = true;
    pageService.get(id!).then((p) => {
      if (alive) {
        setPage(p);
        setLoading(false);
      }
    });
    return () => {
      alive = false;
    };
  }, [id]);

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
        <h1 className="font-display text-xl font-black text-ink-900">لا يمكن عرض المعاينة</h1>
        <p className="text-sm text-ink-500">الصفحة غير موجودة على هذا الجهاز.</p>
        <Link to="/app">
          <Button variant="dark">العودة للوحة التحكم</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen" dir="rtl">
      {/* شريط المعاينة */}
      <div className="fixed inset-x-0 top-0 z-50 flex items-center justify-between gap-3 bg-ink-900/95 px-4 py-2.5 text-white backdrop-blur">
        <div className="flex items-center gap-2.5">
          <span className="text-xs font-black">معاينة مباشرة</span>
          <Badge tone={page.status === 'published' ? 'success' : 'warning'}>
            {page.status === 'published' ? 'منشورة' : 'مسودة'}
          </Badge>
        </div>
        <Link to={`/builder/${page.id}`}>
          <Button size="sm" variant="secondary">
            <Pencil className="size-3.5" />
            متابعة التحرير
          </Button>
        </Link>
      </div>
      <div className="pt-12">
        <PageRenderer page={page} />
      </div>
    </div>
  );
}
