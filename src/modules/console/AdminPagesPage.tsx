import { useCallback, useEffect, useState } from 'react';
import { Globe, CloudOff, Trash2, ExternalLink, Search, FileStack } from 'lucide-react';
import type { AdminPageRow } from '../../core/services/adminService';
import { adminService } from '../../core/services/adminService';
import { publicPageUrl } from '../../core/services/share';
import { timeAgoAr } from '../../shared/utils/time';
import { useToast } from '../../core/store/ToastContext';
import { Spinner, ConfirmModal } from '../../shared/components/ui';
import { Card, IconBtn, StatusPill } from './cui';

/** كل الصفحات في المنصة: بحث + نشر/إيقاف + حذف */
export default function AdminPagesPage() {
  const { toast } = useToast();
  const [rows, setRows] = useState<AdminPageRow[] | null>(null);
  const [query, setQuery] = useState('');
  const [target, setTarget] = useState<AdminPageRow | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [busyId, setBusyId] = useState<string | null>(null);

  const load = useCallback(() => {
    adminService.pages().then(setRows);
  }, []);

  useEffect(load, [load]);

  const toggle = async (row: AdminPageRow) => {
    setBusyId(row.page.id);
    try {
      const next = row.page.status === 'published' ? 'draft' : 'published';
      await adminService.setPageStatus(row.page.id, next);
      load();
      toast(
        next === 'published' ? 'نُشرت الصفحة من وحدة التحكم' : 'أُوقف نشر الصفحة',
        'info',
      );
    } catch (e) {
      toast((e as Error).message, 'error');
    } finally {
      setBusyId(null);
    }
  };

  const remove = async () => {
    if (!target) return;
    setDeleting(true);
    try {
      await adminService.deletePage(target.page.id);
      setTarget(null);
      load();
      toast('حُذفت الصفحة', 'info');
    } finally {
      setDeleting(false);
    }
  };

  const q = query.trim().toLowerCase();
  const filtered = (rows ?? []).filter(
    (r) =>
      r.page.title.includes(query.trim()) ||
      r.page.slug.includes(q) ||
      r.ownerName.includes(query.trim()) ||
      r.ownerEmail.includes(q),
  );

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6">
      <div className="mb-7 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-black text-white">كل الصفحات</h1>
          <p className="mt-1 text-sm text-white/40">صفحات جميع المستخدمين مع صلاحيات الإدارة الكاملة.</p>
        </div>
        {rows && (
          <span className="flex items-center gap-1.5 rounded-full border border-white/10 px-3 py-1.5 text-xs font-bold text-white/50">
            <FileStack className="size-3.5" />
            {rows.length} صفحة
          </span>
        )}
      </div>

      {rows !== null && (
        <div className="relative mb-4 max-w-sm">
          <Search className="absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-white/30" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="ابحث بالعنوان أو الرابط أو المالك…"
            className="w-full rounded-xl border border-white/15 bg-white/5 py-2.5 pe-10 ps-3.5 text-sm text-white placeholder:text-white/25 outline-none transition focus:border-primary-400"
          />
        </div>
      )}

      {rows === null ? (
        <div className="flex justify-center py-28">
          <Spinner className="size-8 text-primary-400" />
        </div>
      ) : (
        <Card className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-right text-sm">
              <thead>
                <tr className="text-[11px] font-bold text-white/35">
                  <th className="px-5 py-3.5 font-bold">الصفحة</th>
                  <th className="px-5 py-3.5 font-bold">المالك</th>
                  <th className="px-5 py-3.5 font-bold">الحالة</th>
                  <th className="px-5 py-3.5 font-bold">المشاهدات</th>
                  <th className="px-5 py-3.5 font-bold">آخر تعديل</th>
                  <th className="px-5 py-3.5" />
                </tr>
              </thead>
              <tbody>
                {filtered.map((row) => {
                  const published = row.page.status === 'published';
                  return (
                    <tr
                      key={row.page.id}
                      className={`border-t border-white/5 transition hover:bg-white/[0.03] ${
                        busyId === row.page.id ? 'pointer-events-none opacity-50' : ''
                      }`}
                    >
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-3">
                          <span
                            className="flex size-9 shrink-0 items-center justify-center rounded-lg text-sm font-black text-white/90"
                            style={{ background: row.page.design.primaryColor }}
                          >
                            {row.page.title.charAt(0)}
                          </span>
                          <div className="min-w-0">
                            <p className="truncate text-[13px] font-black text-white">{row.page.title}</p>
                            <p className="truncate text-[11px] text-white/35" dir="ltr">
                              /p/{row.page.slug}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-3.5">
                        <p className="text-[12px] font-bold text-white/70">{row.ownerName}</p>
                        <p className="text-[10px] text-white/30" dir="ltr">
                          {row.ownerEmail}
                        </p>
                      </td>
                      <td className="px-5 py-3.5">
                        <StatusPill published={published} />
                      </td>
                      <td className="px-5 py-3.5 font-black text-white/70">{row.page.views}</td>
                      <td className="px-5 py-3.5 text-[11px] text-white/40">{timeAgoAr(row.page.updatedAt)}</td>
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-1">
                          {published && (
                            <IconBtn
                              title="فتح الصفحة"
                              onClick={() => window.open(publicPageUrl(row.page.slug), '_blank')}
                            >
                              <ExternalLink className="size-4" />
                            </IconBtn>
                          )}
                          <IconBtn
                            title={published ? 'إيقاف النشر' : 'نشر'}
                            onClick={() => toggle(row)}
                          >
                            {published ? <CloudOff className="size-4" /> : <Globe className="size-4" />}
                          </IconBtn>
                          <IconBtn title="حذف" danger onClick={() => setTarget(row)}>
                            <Trash2 className="size-4" />
                          </IconBtn>
                        </div>
                      </td>
                    </tr>
                  );
                })}
                {filtered.length === 0 && (
                  <tr>
                    <td colSpan={6} className="px-5 py-14 text-center text-xs text-white/30">
                      {q ? 'لا توجد نتائج مطابقة للبحث' : 'لا توجد صفحات بعد'}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      <ConfirmModal
        open={target !== null}
        onClose={() => setTarget(null)}
        onConfirm={remove}
        loading={deleting}
        title="حذف الصفحة نهائيًا؟"
        message={`سيتم حذف «${target?.page.title}» الخاصة بـ ${target?.ownerName} نهائيًا.`}
        confirmLabel="نعم، احذف"
      />
    </div>
  );
}
