import { useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, LayoutTemplate, Layers, Globe, FileClock, Eye, Search, FilePlus2 } from 'lucide-react';
import type { LandingPage } from '../../core/types/models';
import { pageService } from '../../core/services/pageService';
import { publicPageUrl, copyText } from '../../core/services/share';
import { useAuth } from '../../core/store/AuthContext';
import { useToast } from '../../core/store/ToastContext';
import { Button, Input, Modal, ConfirmModal, EmptyState } from '../../shared/components/ui';
import { PageCard } from './components/PageCard';

/** لوحة التحكم: إدارة كل صفحات المستخدم مع إحصائيات سريعة */
export default function DashboardPage() {
  const { user } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();

  const [pages, setPages] = useState<LandingPage[] | null>(null);
  const [query, setQuery] = useState('');
  const [createOpen, setCreateOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [creating, setCreating] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<LandingPage | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [busyId, setBusyId] = useState<string | null>(null);

  const load = useCallback(async () => {
    if (!user) return;
    setPages(await pageService.listMine(user.id));
  }, [user]);

  useEffect(() => {
    load();
  }, [load]);

  const createPage = useCallback(async () => {
    if (!user || creating) return;
    setCreating(true);
    try {
      const page = await pageService.create(user.id, {
        title: newTitle.trim() || 'صفحة جديدة',
      });
      toast('أُنشئت الصفحة — خصّصها الآن');
      navigate(`/builder/${page.id}`);
    } catch (e) {
      toast((e as Error).message, 'error');
    } finally {
      setCreating(false);
    }
  }, [user, creating, newTitle, navigate, toast]);

  const toggleStatus = useCallback(
    async (page: LandingPage) => {
      setBusyId(page.id);
      try {
        const next = await pageService.setStatus(
          page.id,
          page.status === 'published' ? 'draft' : 'published',
        );
        await load();
        toast(
          next.status === 'published'
            ? 'نُشرت الصفحة — الرابط جاهز للمشاركة'
            : 'أُعيدت الصفحة إلى مسودة',
          next.status === 'published' ? 'success' : 'info',
        );
      } catch (e) {
        toast((e as Error).message, 'error');
      } finally {
        setBusyId(null);
      }
    },
    [load, toast],
  );

  const duplicate = useCallback(
    async (page: LandingPage) => {
      if (!user) return;
      setBusyId(page.id);
      try {
        await pageService.duplicate(page.id, user.id);
        await load();
        toast('أُنشئت نسخة من الصفحة');
      } catch (e) {
        toast((e as Error).message, 'error');
      } finally {
        setBusyId(null);
      }
    },
    [user, load, toast],
  );

  const share = useCallback(
    async (page: LandingPage) => {
      const ok = await copyText(publicPageUrl(page.slug));
      toast(ok ? 'نُسخ رابط المشاركة' : 'تعذّر النسخ', ok ? 'success' : 'error');
    },
    [toast],
  );

  const remove = useCallback(async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await pageService.remove(deleteTarget.id);
      setDeleteTarget(null);
      await load();
      toast('حُذفت الصفحة', 'info');
    } finally {
      setDeleting(false);
    }
  }, [deleteTarget, load, toast]);

  const filtered = (pages ?? []).filter(
    (p) => p.title.includes(query.trim()) || p.slug.includes(query.trim().toLowerCase()),
  );

  const stats = [
    { label: 'إجمالي الصفحات', value: pages?.length ?? 0, icon: Layers, tone: 'bg-primary-50 text-primary-600' },
    { label: 'منشورة', value: pages?.filter((p) => p.status === 'published').length ?? 0, icon: Globe, tone: 'bg-emerald-50 text-emerald-600' },
    { label: 'مسودات', value: pages?.filter((p) => p.status === 'draft').length ?? 0, icon: FileClock, tone: 'bg-amber-50 text-amber-600' },
    { label: 'المشاهدات', value: pages?.reduce((a, p) => a + p.views, 0) ?? 0, icon: Eye, tone: 'bg-sky-50 text-sky-600' },
  ];

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      {/* الترحيب */}
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-black text-ink-900 sm:text-3xl">
            مرحبًا، {user?.name?.split(' ')[0]}
          </h1>
          <p className="mt-1 text-sm text-ink-500">ها كل صفحاتك في مكان واحد — أنشئ، عدّل، انشر، وشارك.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => navigate('/app/templates')}>
            <LayoutTemplate className="size-4" />
            من قالب جاهز
          </Button>
          <Button onClick={() => setCreateOpen(true)}>
            <Plus className="size-4" />
            صفحة جديدة
          </Button>
        </div>
      </div>

      {/* الإحصائيات */}
      <div className="mb-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {stats.map((s) => {
          const Icon = s.icon;
          return (
            <div key={s.label} className="flex items-center gap-3.5 rounded-2xl border border-ink-100 bg-white p-4">
              <span className={`flex size-11 shrink-0 items-center justify-center rounded-xl ${s.tone}`}>
                <Icon className="size-5" />
              </span>
              <div>
                <p className="font-display text-2xl font-black leading-none text-ink-900">{s.value}</p>
                <p className="mt-1 text-[11px] font-bold text-ink-400">{s.label}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* البحث */}
      {(pages?.length ?? 0) > 0 && (
        <div className="relative mb-5 max-w-sm">
          <Search className="absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-ink-400" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="ابحث بالعنوان أو الرابط…"
            className="pr-10"
          />
        </div>
      )}

      {/* المحتوى */}
      {pages === null ? (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {[0, 1, 2].map((i) => (
            <div key={i} className="animate-pulse overflow-hidden rounded-3xl border border-ink-100 bg-white">
              <div className="h-36 bg-ink-100" />
              <div className="space-y-3 p-4">
                <div className="h-4 w-2/3 rounded bg-ink-100" />
                <div className="h-3 w-1/2 rounded bg-ink-100" />
                <div className="h-9 w-full rounded-xl bg-ink-100" />
              </div>
            </div>
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <EmptyState
          icon={FilePlus2}
          title={query ? 'لا توجد نتائج مطابقة' : 'لا توجد صفحات بعد'}
          description={
            query
              ? 'جرّب كلمة بحث أخرى أو أنشئ صفحة جديدة.'
              : 'أنشئ صفحتك الأولى خلال دقائق — ابدأ من صفحة فارغة أو قالب جاهز.'
          }
          action={
            query ? undefined : (
              <div className="flex gap-2">
                <Button onClick={() => setCreateOpen(true)}>
                  <Plus className="size-4" />
                  صفحة جديدة
                </Button>
                <Button variant="outline" onClick={() => navigate('/app/templates')}>
                  تصفّح القوالب
                </Button>
              </div>
            )
          }
        />
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {filtered.map((page) => (
            <PageCard
              key={page.id}
              page={page}
              busy={busyId === page.id}
              onToggleStatus={toggleStatus}
              onDuplicate={duplicate}
              onShare={share}
              onDelete={setDeleteTarget}
            />
          ))}
        </div>
      )}

      {/* نفافذ */}
      <Modal
        open={createOpen}
        onClose={() => setCreateOpen(false)}
        title="إنشاء صفحة جديدة"
        footer={
          <>
            <Button onClick={createPage} loading={creating}>
              إنشاء وبدء التحرير
            </Button>
            <Button variant="ghost" onClick={() => setCreateOpen(false)}>
              تراجع
            </Button>
          </>
        }
      >
        <div className="space-y-2">
          <Input
            autoFocus
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && createPage()}
            placeholder="مثال: صفحة إطلاق المنتج الجديد"
          />
          <p className="text-[11px] leading-relaxed text-ink-400">
            ستبدأ بصفحة فارغة بأقسام أساسية. لتصميم احترافي جاهز، جرّب
            'من قالب جاهز'.
          </p>
        </div>
      </Modal>

      <ConfirmModal
        open={deleteTarget !== null}
        onClose={() => setDeleteTarget(null)}
        onConfirm={remove}
        loading={deleting}
        title="حذف الصفحة نهائيًا؟"
        message={`سيتم حذف «${deleteTarget?.title}» نهائيًا وسيتوقف رابطها العام فورًا.`}
        confirmLabel="نعم، احذف"
      />
    </div>
  );
}
