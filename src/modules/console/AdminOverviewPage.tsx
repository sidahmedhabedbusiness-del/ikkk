import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Users, FileStack, Globe, Eye, ShieldCheck, TrendingUp, Clock4, Banknote } from 'lucide-react';
import type { AdminOverview } from '../../core/services/adminService';
import { adminService } from '../../core/services/adminService';
import { timeAgoAr } from '../../shared/utils/time';
import { Spinner } from '../../shared/components/ui';
import { Card, StatCard, StatusPill } from './cui';

/** نظرة عامة: أرقام المنصة وأحدث وأكثر الصفحات مشاهدة */
export default function AdminOverviewPage() {
  const [data, setData] = useState<AdminOverview | null>(null);

  useEffect(() => {
    adminService.overview().then(setData);
  }, []);

  if (!data) {
    return (
      <div className="flex justify-center py-28">
        <Spinner className="size-8 text-primary-400" />
      </div>
    );
  }

  const maxViews = Math.max(1, ...data.top.map((r) => r.page.views));

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6">
      <div className="mb-7">
        <h1 className="font-display text-2xl font-black text-white">نظرة عامة على المنصة</h1>
        <p className="mt-1 text-sm text-white/40">مؤشرات حية من بيانات كل المستخدمين والصفحات.</p>
      </div>

      <div className="mb-6 grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-5">
        <StatCard icon={Users} label="مستخدمون مسجلون" value={data.users} tone="bg-primary-500/15 text-primary-300" />
        <StatCard icon={FileStack} label="إجمالي الصفحات" value={data.pages} tone="bg-sky-400/15 text-sky-300" />
        <StatCard icon={Globe} label="صفحات منشورة" value={data.published} tone="bg-emerald-400/15 text-emerald-300" />
        <StatCard icon={Eye} label="إجمالي المشاهدات" value={data.views} tone="bg-amber-400/15 text-amber-300" />
        <StatCard icon={Banknote} label="الإيرادات (ر.س)" value={data.revenue} tone="bg-fuchsia-500/15 text-fuchsia-300" />
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        {/* أحدث الصفحات */}
        <Card className="p-5">
          <p className="mb-4 flex items-center gap-2 text-sm font-black text-white">
            <Clock4 className="size-4 text-primary-300" />
            أحدث الصفحات
          </p>
          <div className="space-y-1">
            {data.recent.map((row) => (
              <div key={row.page.id} className="flex items-center gap-3 rounded-xl px-2 py-2.5 transition hover:bg-white/[0.03]">
                <span
                  className="flex size-9 shrink-0 items-center justify-center rounded-lg text-sm font-black text-white/90"
                  style={{ background: row.page.design.primaryColor }}
                >
                  {row.page.title.charAt(0)}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[13px] font-black text-white">{row.page.title}</p>
                  <p className="truncate text-[11px] text-white/35">
                    {row.ownerName} · {timeAgoAr(row.page.updatedAt)}
                  </p>
                </div>
                <StatusPill published={row.page.status === 'published'} />
              </div>
            ))}
            {data.recent.length === 0 && (
              <p className="py-8 text-center text-xs text-white/30">لا توجد صفحات بعد</p>
            )}
          </div>
          <Link
            to="/console/dashboard/pages"
            className="mt-3 block rounded-xl border border-white/10 py-2 text-center text-[11px] font-bold text-white/50 transition hover:bg-white/5 hover:text-white"
          >
            عرض كل الصفحات
          </Link>
        </Card>

        {/* الأكثر مشاهدة */}
        <Card className="p-5">
          <p className="mb-4 flex items-center gap-2 text-sm font-black text-white">
            <TrendingUp className="size-4 text-emerald-300" />
            الأكثر مشاهدة
          </p>
          <div className="space-y-4">
            {data.top.map((row) => (
              <div key={row.page.id}>
                <div className="mb-1.5 flex items-center justify-between gap-2 text-xs">
                  <span className="min-w-0 truncate font-bold text-white/80">{row.page.title}</span>
                  <span className="shrink-0 font-black text-white/50">{row.page.views}</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full bg-gradient-to-l from-primary-400 to-fuchsia-500 transition-all duration-700"
                    style={{ width: `${Math.max(6, (row.page.views / maxViews) * 100)}%` }}
                  />
                </div>
              </div>
            ))}
            {data.top.length === 0 && (
              <p className="py-8 text-center text-xs text-white/30">لا توجد مشاهدات مسجلة بعد</p>
            )}
          </div>

          <div className="mt-6 flex items-start gap-2.5 rounded-xl border border-primary-500/25 bg-primary-500/10 p-3.5">
            <ShieldCheck className="mt-0.5 size-4 shrink-0 text-primary-300" />
            <p className="text-[11px] leading-relaxed text-white/50">
              هذه اللوحة مخفية وغير مرتبطة من أي مكان داخل الواجهة — احتفظ
              بالرابط في مكان آمن، وغيّر كلمة المرور الرئيسية من ملف الإعدادات دومًا.
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
}
