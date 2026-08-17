import { Trash2 } from 'lucide-react';
import type { LandingPage } from '../../../core/types/models';
import { Field, Input, Textarea, Badge, Button } from '../../../shared/components/ui';
import { timeAgoAr } from '../../../shared/utils/time';

/** لوحة الإعدادات: العنوان والرابط ومعلومات الصفحة ومنطقة الخطر */
export function SettingsPanel({
  page,
  onMetaChange,
  onDelete,
}: {
  page: LandingPage;
  onMetaChange: (patch: Partial<Pick<LandingPage, 'title' | 'slug' | 'description'>>) => void;
  onDelete: () => void;
}) {
  return (
    <div className="space-y-6">
      <Field label="عنوان الصفحة">
        <Input value={page.title} onChange={(e) => onMetaChange({ title: e.target.value })} />
      </Field>

      <Field
        label="الرابط المخصص (Slug)"
        hint="حروف إنجليزية صغيرة وأرقام وشرطات فقط — يبدو كرابط المشاركة العام"
      >
        <div className="flex items-center overflow-hidden rounded-xl border border-ink-200 bg-white focus-within:border-primary-500 focus-within:ring-4 focus-within:ring-primary-500/15">
          <span className="border-e border-ink-200 bg-ink-50 px-3 py-2.5 text-xs font-bold text-ink-400" dir="ltr">
            /p/
          </span>
          <input
            value={page.slug}
            dir="ltr"
            onChange={(e) => onMetaChange({ slug: e.target.value })}
            className="w-full px-3 py-2.5 text-left text-sm text-ink-900 outline-none"
            placeholder="my-page"
          />
        </div>
      </Field>

      <Field label="وصف مختصر" hint="يظهر في نتائج البحث ومعاينة مشاركة الرابط">
        <Textarea
          value={page.description}
          rows={3}
          placeholder="وصف من سطر واحد لصفحتك…"
          onChange={(e) => onMetaChange({ description: e.target.value })}
        />
      </Field>

      <div className="space-y-2.5 rounded-2xl border border-ink-200 bg-white p-4">
        <p className="text-xs font-black text-ink-700">معلومات الصفحة</p>
        <div className="flex flex-wrap items-center gap-2 text-[11px] text-ink-500">
          <Badge tone={page.status === 'published' ? 'success' : 'warning'}>
            {page.status === 'published' ? 'منشورة' : 'مسودة'}
          </Badge>
          {page.templateName && <Badge tone="primary">قالب: {page.templateName}</Badge>}
        </div>
        <ul className="space-y-1.5 text-[11px] text-ink-400">
          <li>أُنشئت: {timeAgoAr(page.createdAt)}</li>
          <li>آخر تعديل: {timeAgoAr(page.updatedAt)}</li>
          <li>المشاهدات: {page.views}</li>
        </ul>
      </div>

      <div className="rounded-2xl border border-red-200 bg-red-50/60 p-4">
        <p className="mb-1 text-xs font-black text-red-700">منطقة الخطر</p>
        <p className="mb-3 text-[11px] leading-relaxed text-red-600/80">
          حذف الصفحة نهائي ولا يمكن التراجع عنه، وسيتوقف رابط المشاركة فورًا.
        </p>
        <Button variant="danger" size="sm" onClick={onDelete}>
          <Trash2 className="size-3.5" />
          حذف الصفحة
        </Button>
      </div>
    </div>
  );
}
