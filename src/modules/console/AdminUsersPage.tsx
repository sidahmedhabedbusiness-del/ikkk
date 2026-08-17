import { useCallback, useEffect, useState } from 'react';
import { Trash2, Users } from 'lucide-react';
import type { AdminUserRow } from '../../core/services/adminService';
import { adminService } from '../../core/services/adminService';
import { timeAgoAr } from '../../shared/utils/time';
import { useToast } from '../../core/store/ToastContext';
import { Spinner, ConfirmModal } from '../../shared/components/ui';
import { Card, IconBtn } from './cui';

/** إدارة المستخدمين: قائمة + حذف مستخدم مع صفحاته */
export default function AdminUsersPage() {
  const { toast } = useToast();
  const [rows, setRows] = useState<AdminUserRow[] | null>(null);
  const [target, setTarget] = useState<AdminUserRow | null>(null);
  const [deleting, setDeleting] = useState(false);

  const load = useCallback(() => {
    adminService.users().then(setRows);
  }, []);

  useEffect(load, [load]);

  const remove = async () => {
    if (!target) return;
    setDeleting(true);
    try {
      await adminService.deleteUser(target.id);
      setTarget(null);
      load();
      toast('حُذف المستخدم وكل صفحاته', 'info');
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6">
      <div className="mb-7 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-black text-white">المستخدمون</h1>
          <p className="mt-1 text-sm text-white/40">كل الحسابات المسجلة في المنصة.</p>
        </div>
        {rows && (
          <span className="flex items-center gap-1.5 rounded-full border border-white/10 px-3 py-1.5 text-xs font-bold text-white/50">
            <Users className="size-3.5" />
            {rows.length} مستخدم
          </span>
        )}
      </div>

      {rows === null ? (
        <div className="flex justify-center py-28">
          <Spinner className="size-8 text-primary-400" />
        </div>
      ) : (
        <Card className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] text-right text-sm">
              <thead>
                <tr className="text-[11px] font-bold text-white/35">
                  <th className="px-5 py-3.5 font-bold">المستخدم</th>
                  <th className="px-5 py-3.5 font-bold">الباقة</th>
                  <th className="px-5 py-3.5 font-bold">الصفحات</th>
                  <th className="px-5 py-3.5 font-bold">المشاهدات</th>
                  <th className="px-5 py-3.5 font-bold">الرصيد</th>
                  <th className="px-5 py-3.5 font-bold">الانضمام</th>
                  <th className="px-5 py-3.5" />
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row.id} className="border-t border-white/5 transition hover:bg-white/[0.03]">
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary-500/20 text-sm font-black text-primary-300">
                          {row.name.charAt(0)}
                        </span>
                        <div className="min-w-0">
                          <p className="truncate text-[13px] font-black text-white">{row.name}</p>
                          <p className="truncate text-[11px] text-white/35" dir="ltr">
                            {row.email}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-3.5">
                      <span
                        className={`rounded-full px-2.5 py-1 text-[10px] font-black ${
                          row.plan === 'pro'
                            ? 'bg-fuchsia-400/15 text-fuchsia-300'
                            : 'bg-white/10 text-white/50'
                        }`}
                      >
                        {row.plan === 'pro' ? 'الاحترافية' : row.plan === 'business' ? 'الأعمال' : 'مجانية'}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 font-black text-white/70">{row.pages}</td>
                    <td className="px-5 py-3.5 font-black text-white/70">{row.views}</td>
                    <td className="px-5 py-3.5 text-[12px] font-bold text-emerald-300">{row.wallet} ر.س</td>
                    <td className="px-5 py-3.5 text-[11px] text-white/40">{timeAgoAr(row.createdAt)}</td>
                    <td className="px-5 py-3.5">
                      <IconBtn title="حذف المستخدم" danger onClick={() => setTarget(row)}>
                        <Trash2 className="size-4" />
                      </IconBtn>
                    </td>
                  </tr>
                ))}
                {rows.length === 0 && (
                  <tr>
                    <td colSpan={7} className="px-5 py-14 text-center text-xs text-white/30">
                      لا يوجد مستخدمون مسجلون بعد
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
        title="حذف المستخدم نهائيًا؟"
        message={`سيتم حذف «${target?.name}» وجميع صفحاته (${target?.pages}) نهائيًا. لا يمكن التراجع عن هذا الإجراء.`}
        confirmLabel="نعم، احذف المستخدم"
      />
    </div>
  );
}
