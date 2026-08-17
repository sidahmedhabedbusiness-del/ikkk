import { useNavigate } from 'react-router-dom';
import {
  Pencil,
  Eye,
  MoreHorizontal,
  Share2,
  Globe,
  CloudOff,
  Copy,
  Trash2,
  ExternalLink,
} from 'lucide-react';
import type { LandingPage } from '../../../core/types/models';
import { timeAgoAr } from '../../../shared/utils/time';
import { Badge, Button, Dropdown } from '../../../shared/components/ui';
import { previewPageUrl, publicPageUrl } from '../../../core/services/share';

/**
 * بطاقة صفحة داخل لوحة التحكم مع كل الإجراءات:
 * تعديل / معاينة / نشر / مشاركة / نسخ / حذف
 */
export function PageCard({
  page,
  onToggleStatus,
  onDuplicate,
  onShare,
  onDelete,
  busy,
}: {
  page: LandingPage;
  onToggleStatus: (page: LandingPage) => void;
  onDuplicate: (page: LandingPage) => void;
  onShare: (page: LandingPage) => void;
  onDelete: (page: LandingPage) => void;
  busy: boolean;
}) {
  const navigate = useNavigate();
  const published = page.status === 'published';

  return (
    <article
      className={`group overflow-hidden rounded-3xl border border-ink-100 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-ink-200 hover:shadow-xl hover:shadow-ink-900/5 ${
        busy ? 'pointer-events-none opacity-60' : ''
      }`}
    >
      {/* المصّغر */}
      <div className="relative h-36 overflow-hidden">
        {page.thumbnail ? (
          <img src={page.thumbnail} alt="" className="size-full object-cover transition-transform duration-500 group-hover:scale-105" />
        ) : (
          <div
            className="flex size-full items-center justify-center"
            style={{
              background: `linear-gradient(135deg, ${page.design.primaryColor}, ${page.design.primaryColor}bb 55%, #17142b)`,
            }}
          >
            <span className="font-display text-5xl font-black text-white/85">{page.title.charAt(0)}</span>
          </div>
        )}
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/35 to-transparent" />
        <div className="absolute right-3 top-3">
          <Badge
            tone={published ? 'success' : 'warning'}
            className="border-transparent bg-white/95 shadow-sm backdrop-blur"
          >
            {published ? 'منشورة' : 'مسودة'}
          </Badge>
        </div>
        {page.templateName && (
          <span className="absolute bottom-3 right-3 rounded-full bg-ink-950/60 px-2.5 py-1 text-[10px] font-bold text-white backdrop-blur">
            قالب: {page.templateName}
          </span>
        )}
      </div>

      {/* المحتوى */}
      <div className="p-4">
        <h3 className="truncate font-display text-[15px] font-black text-ink-900">{page.title}</h3>
        <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-ink-400">
          <span className="rounded-lg bg-ink-50 px-2 py-0.5 font-bold" dir="ltr">
            /p/{page.slug}
          </span>
          <span className="flex items-center gap-1">
            <Eye className="size-3.5" />
            {page.views}
          </span>
          <span>{timeAgoAr(page.updatedAt)}</span>
        </div>

        {/* الإجراءات */}
        <div className="mt-4 flex items-center justify-between gap-2 border-t border-ink-100 pt-3.5">
          <Button variant="outline" size="sm" onClick={() => navigate(`/builder/${page.id}`)}>
            <Pencil className="size-3.5" />
            تعديل
          </Button>
          <Dropdown
            align="end"
            trigger={
              <Button variant="ghost" size="icon" title="خيارات إضافية">
                <MoreHorizontal className="size-4" />
              </Button>
            }
            items={[
              {
                label: 'معاينة مباشرة',
                icon: Eye,
                onClick: () => window.open(previewPageUrl(page.id), '_blank'),
              },
              ...(published
                ? [
                    {
                      label: 'فتح الصفحة المنشورة',
                      icon: ExternalLink,
                      onClick: () => window.open(publicPageUrl(page.slug), '_blank'),
                    },
                    { label: 'نسخ رابط المشاركة', icon: Share2, onClick: () => onShare(page) },
                  ]
                : []),
              {
                label: published ? 'إلغاء النشر' : 'نشر',
                icon: published ? CloudOff : Globe,
                onClick: () => onToggleStatus(page),
              },
              { label: 'إنشاء نسخة', icon: Copy, onClick: () => onDuplicate(page) },
              { label: 'حذف الصفحة', icon: Trash2, danger: true, onClick: () => onDelete(page) },
            ]}
          />
        </div>
      </div>
    </article>
  );
}
