import { useCallback, useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  ArrowRight,
  Save,
  Eye,
  Share2,
  Globe,
  CloudOff,
  ExternalLink,
  Monitor,
  Tablet,
  Smartphone,
  FileText,
  Palette,
  Settings2,
  SearchX,
} from 'lucide-react';
import type { LandingPage, SectionType } from '../../core/types/models';
import { pageService } from '../../core/services/pageService';
import { publicPageUrl, previewPageUrl, copyText } from '../../core/services/share';
import { useAuth } from '../../core/store/AuthContext';
import { useToast } from '../../core/store/ToastContext';
import { Button, Badge, Spinner, ConfirmModal } from '../../shared/components/ui';
import { PageRenderer } from './renderer/PageRenderer';
import { ContentPanel } from './components/ContentPanel';
import { DesignPanel } from './components/DesignPanel';
import { SettingsPanel } from './components/SettingsPanel';

type Tab = 'content' | 'design' | 'settings';
type Device = 'desktop' | 'tablet' | 'mobile';

const deviceWidths: Record<Device, string> = {
  desktop: '100%',
  tablet: '768px',
  mobile: '414px',
};

const tabs: { key: Tab; label: string; icon: typeof FileText }[] = [
  { key: 'content', label: 'المحتوى', icon: FileText },
  { key: 'design', label: 'التصميم', icon: Palette },
  { key: 'settings', label: 'الإعدادات', icon: Settings2 },
];

export default function BuilderPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { toast } = useToast();

  const [page, setPage] = useState<LandingPage | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [dirty, setDirty] = useState(false);
  const [saving, setSaving] = useState(false);
  const [publishing, setPublishing] = useState(false);
  const [tab, setTab] = useState<Tab>('content');
  const [expanded, setExpanded] = useState<SectionType | null>('hero');
  const [device, setDevice] = useState<Device>('desktop');
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    let alive = true;
    pageService.get(id!).then((p) => {
      if (!alive) return;
      if (!p || p.ownerId !== user?.id) {
        setNotFound(true);
      } else {
        setPage(p);
      }
      setLoading(false);
    });
    return () => {
      alive = false;
    };
  }, [id, user?.id]);

  /** كل التعديلات تمر من هنا لتفعيل مؤشر "تغييرات غير محفوظة" */
  const mutate = useCallback((fn: (p: LandingPage) => LandingPage) => {
    setPage((prev) => (prev ? fn(prev) : prev));
    setDirty(true);
  }, []);

  const updateContent = useCallback(
    (sectionId: string, key: string, value: any) => {
      mutate((p) => ({
        ...p,
        sections: p.sections.map((s) =>
          s.id === sectionId ? { ...s, content: { ...s.content, [key]: value } } : s,
        ),
      }));
    },
    [mutate],
  );

  const toggleSection = useCallback(
    (sectionId: string, enabled: boolean) => {
      mutate((p) => ({
        ...p,
        sections: p.sections.map((s) => (s.id === sectionId ? { ...s, enabled } : s)),
      }));
    },
    [mutate],
  );

  const save = useCallback(async () => {
    if (!page || saving) return;
    setSaving(true);
    try {
      const saved = await pageService.update(page);
      setPage(saved);
      setDirty(false);
      toast('تم حفظ الصفحة بنجاح');
    } catch (e) {
      toast((e as Error).message, 'error');
    } finally {
      setSaving(false);
    }
  }, [page, saving, toast]);

  const togglePublish = useCallback(async () => {
    if (!page || publishing) return;
    setPublishing(true);
    try {
      let current = page;
      if (dirty) {
        current = await pageService.update(page);
        setDirty(false);
      }
      const next = await pageService.setStatus(
        current.id,
        current.status === 'published' ? 'draft' : 'published',
      );
      setPage(next);
      toast(
        next.status === 'published'
          ? 'نُشرت صفحتك بنجاح — شاركها مع العالم'
          : 'أُعيدت الصفحة إلى مسودة',
        next.status === 'published' ? 'success' : 'info',
      );
    } catch (e) {
      toast((e as Error).message, 'error');
    } finally {
      setPublishing(false);
    }
  }, [page, publishing, dirty, toast]);

  const share = useCallback(async () => {
    if (!page) return;
    const ok = await copyText(publicPageUrl(page.slug));
    toast(ok ? 'نُسخ رابط المشاركة — أرسله لمن تريد' : 'تعذّر النسخ، انسخ الرابط يدويًا', ok ? 'success' : 'error');
  }, [page, toast]);

  const remove = useCallback(async () => {
    if (!page) return;
    setDeleting(true);
    try {
      await pageService.remove(page.id);
      toast('حُذفت الصفحة', 'info');
      navigate('/app');
    } finally {
      setDeleting(false);
    }
  }, [page, navigate, toast]);

  // Ctrl/Cmd + S للحفظ السريع
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 's') {
        e.preventDefault();
        save();
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [save]);

  // تنبيه قبل مغادرة الصفحة مع تغييرات غير محفوظة
  useEffect(() => {
    if (!dirty) return;
    const handler = (e: BeforeUnloadEvent) => {
      e.preventDefault();
    };
    window.addEventListener('beforeunload', handler);
    return () => window.removeEventListener('beforeunload', handler);
  }, [dirty]);

  if (loading) {
    return (
      <div className="flex h-screen flex-col items-center justify-center gap-4 bg-paper">
        <Spinner className="size-8 text-primary-600" />
        <p className="text-sm font-bold text-ink-500">جارٍ تحميل المحرر…</p>
      </div>
    );
  }

  if (notFound || !page) {
    return (
      <div className="flex h-screen flex-col items-center justify-center gap-4 bg-paper px-6 text-center">
        <SearchX className="size-12 text-ink-300" />
        <h1 className="font-display text-xl font-black text-ink-900">الصفحة غير موجودة</h1>
        <p className="text-sm text-ink-500">ربما حُذفت الصفحة أو أن الرابط غير صحيح.</p>
        <Button variant="dark" onClick={() => navigate('/app')}>
          <ArrowRight className="size-4" />
          العودة للوحة التحكم
        </Button>
      </div>
    );
  }

  const published = page.status === 'published';

  return (
    <div className="flex h-screen flex-col overflow-hidden bg-paper">
      {/* الشريط العلوي */}
      <header className="relative z-40 flex h-[60px] shrink-0 items-center justify-between gap-3 border-b border-ink-100 bg-white px-3 sm:px-4">
        <div className="flex min-w-0 items-center gap-2.5">
          <button
            onClick={() => navigate('/app')}
            title="العودة"
            className="flex size-9 shrink-0 items-center justify-center rounded-xl text-ink-500 transition hover:bg-ink-100 hover:text-ink-900"
          >
            <ArrowRight className="size-5" />
          </button>
          <div className="min-w-0">
            <input
              value={page.title}
              onChange={(e) => mutate((p) => ({ ...p, title: e.target.value }))}
              className="w-36 rounded-lg border border-transparent bg-transparent px-1.5 py-1 text-sm font-black text-ink-900 transition hover:border-ink-200 focus:border-primary-300 focus:bg-white focus:outline-none sm:w-56"
            />
            <p className="hidden px-1.5 text-[10px] text-ink-400 sm:block" dir="ltr">
              /p/{page.slug}
            </p>
          </div>
          <Badge tone={published ? 'success' : 'warning'} className="hidden sm:inline-flex">
            {published ? 'منشورة' : 'مسودة'}
          </Badge>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          {/* مبدّل الأجهزة */}
          <div className="hidden items-center rounded-xl bg-ink-100 p-1 md:flex">
            {(
              [
                { key: 'desktop', icon: Monitor },
                { key: 'tablet', icon: Tablet },
                { key: 'mobile', icon: Smartphone },
              ] as const
            ).map(({ key, icon: Icon }) => (
              <button
                key={key}
                onClick={() => setDevice(key)}
                className={`flex size-7 items-center justify-center rounded-lg transition ${
                  device === key ? 'bg-white text-primary-600 shadow-sm' : 'text-ink-400 hover:text-ink-700'
                }`}
              >
                <Icon className="size-4" />
              </button>
            ))}
          </div>

          <Button variant="ghost" size="sm" onClick={() => window.open(previewPageUrl(page.id), '_blank')}>
            <Eye className="size-4" />
            <span className="hidden lg:inline">معاينة</span>
          </Button>

          {published && (
            <>
              <Button variant="secondary" size="sm" onClick={share}>
                <Share2 className="size-4" />
                <span className="hidden lg:inline">مشاركة</span>
              </Button>
              <Button
                variant="ghost"
                size="icon"
                title="فتح الصفحة المنشورة"
                onClick={() => window.open(publicPageUrl(page.slug), '_blank')}
              >
                <ExternalLink className="size-4" />
              </Button>
            </>
          )}

          <Button variant="dark" size="sm" onClick={save} loading={saving} className="relative">
            <Save className="size-4" />
            <span className="hidden lg:inline">حفظ</span>
            {dirty && !saving && (
              <span className="absolute -left-1 -top-1 size-2.5 rounded-full bg-amber-400 ring-2 ring-white" />
            )}
          </Button>

          <Button size="sm" onClick={togglePublish} loading={publishing} variant={published ? 'outline' : 'primary'}>
            {published ? <CloudOff className="size-4" /> : <Globe className="size-4" />}
            <span className="hidden sm:inline">{published ? 'إلغاء النشر' : 'نشر'}</span>
          </Button>
        </div>
      </header>

      {/* جسم المحرر */}
      <div className="flex min-h-0 flex-1 flex-col-reverse lg:flex-row">
        {/* لوحة الأدوات */}
        <aside className="flex h-[46%] w-full shrink-0 flex-col border-t border-ink-100 bg-ink-50/70 lg:h-auto lg:w-[340px] lg:border-l lg:border-t-0 xl:w-[360px]">
          <div className="flex shrink-0 gap-1 border-b border-ink-100 bg-white p-2">
            {tabs.map((t) => {
              const Icon = t.icon;
              return (
                <button
                  key={t.key}
                  onClick={() => setTab(t.key)}
                  className={`flex flex-1 items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-black transition ${
                    tab === t.key ? 'bg-primary-600 text-white shadow-sm' : 'text-ink-500 hover:bg-ink-100'
                  }`}
                >
                  <Icon className="size-4" />
                  {t.label}
                </button>
              );
            })}
          </div>

          <div className="min-h-0 flex-1 overflow-y-auto p-4">
            {tab === 'content' && (
              <ContentPanel
                page={page}
                expanded={expanded}
                onExpand={setExpanded}
                onContentChange={updateContent}
                onToggle={toggleSection}
              />
            )}
            {tab === 'design' && (
              <DesignPanel
                design={page.design}
                onChange={(patch) => mutate((p) => ({ ...p, design: { ...p.design, ...patch } }))}
              />
            )}
            {tab === 'settings' && (
              <SettingsPanel
                page={page}
                onMetaChange={(patch) => mutate((p) => ({ ...p, ...patch }))}
                onDelete={() => setConfirmDelete(true)}
              />
            )}
          </div>
        </aside>

        {/* لوحة المعاينة المباشرة */}
        <div className="dot-grid min-h-0 flex-1 overflow-auto bg-ink-100 p-3 sm:p-6">
          <div
            className="mx-auto min-h-full overflow-hidden rounded-xl bg-white shadow-2xl ring-1 ring-ink-900/10 transition-[max-width] duration-300"
            style={{ maxWidth: deviceWidths[device] }}
            onClickCapture={(e) => {
              const anchor = (e.target as HTMLElement).closest('a');
              if (anchor) {
                e.preventDefault();
                e.stopPropagation();
              }
            }}
          >
            <PageRenderer page={page} />
          </div>
        </div>
      </div>

      <ConfirmModal
        open={confirmDelete}
        onClose={() => setConfirmDelete(false)}
        onConfirm={remove}
        loading={deleting}
        title="حذف الصفحة نهائيًا؟"
        message={`سيتم حذف «${page.title}» وجميع محتوياتها نهائيًا. هذا الإجراء لا يمكن التراجع عنه.`}
        confirmLabel="نعم، احذف الصفحة"
      />
    </div>
  );
}
