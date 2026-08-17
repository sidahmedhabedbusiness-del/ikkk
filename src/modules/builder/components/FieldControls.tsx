import { Plus, Trash2 } from 'lucide-react';
import { Field, Input, Textarea, Select } from '../../../shared/components/ui';
import type { FieldDef, ListFieldDef } from '../sections/registry';

/** مكوّن حقل واحد — يعرض المحرر المناسب حسب نوع الحقل */
export function FControl({
  field,
  value,
  onChange,
}: {
  field: FieldDef;
  value: any;
  onChange: (value: any) => void;
}) {
  const body = (() => {
    switch (field.type) {
      case 'textarea':
        return (
          <Textarea
            value={value ?? ''}
            rows={3}
            placeholder={field.placeholder}
            onChange={(e) => onChange(e.target.value)}
          />
        );
      case 'select':
        return (
          <Select value={String(value ?? '')} onChange={(e) => onChange(e.target.value)}>
            {(field.options ?? []).map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </Select>
        );
      case 'image':
        return (
          <div>
            <Input
              value={value ?? ''}
              placeholder="ألصق رابط الصورة (https://…)"
              dir="ltr"
              className="text-left"
              onChange={(e) => onChange(e.target.value)}
            />
            {value ? (
              <img
                src={value}
                alt=""
                className="mt-2 h-20 w-full rounded-lg border border-ink-100 object-cover"
                onError={(e) => ((e.target as HTMLImageElement).style.display = 'none')}
              />
            ) : (
              <p className="mt-1.5 text-[11px] text-ink-400">لم تُحدّد صورة — يُخفى مكانها تلقائيًا</p>
            )}
          </div>
        );
      case 'checkbox':
        return (
          <button
            type="button"
            onClick={() => onChange(!value)}
            className={`flex w-full items-center justify-between rounded-xl border px-3.5 py-2.5 text-xs font-bold transition ${
              value
                ? 'border-primary-300 bg-primary-50 text-primary-700'
                : 'border-ink-200 bg-white text-ink-500 hover:border-ink-300'
            }`}
          >
            {value ? 'مفعّلة' : 'غير مفعّلة'}
            <span
              className={`relative h-5 w-9 rounded-full transition ${value ? 'bg-primary-600' : 'bg-ink-200'}`}
            >
              <span
                className="absolute top-[2px] right-[2px] size-4 rounded-full bg-white transition-transform"
                style={{ transform: value ? 'translateX(-16px)' : 'translateX(0)' }}
              />
            </span>
          </button>
        );
      default:
        return (
          <Input
            value={value ?? ''}
            placeholder={field.placeholder}
            onChange={(e) => onChange(e.target.value)}
          />
        );
    }
  })();

  return (
    <Field label={field.label} hint={field.hint}>
      {body}
    </Field>
  );
}

/** محرر قائمة عناصر (مميزات / آراء / باقات …) */
export function LControl({
  def,
  value,
  onChange,
}: {
  def: ListFieldDef;
  value: any[];
  onChange: (items: any[]) => void;
}) {
  const items: any[] = Array.isArray(value) ? value : [];
  const isPrimitive = def.itemFields.length === 0;

  const updateItem = (index: number, next: any) =>
    onChange(items.map((it, i) => (i === index ? next : it)));
  const updateField = (index: number, key: string, v: any) =>
    updateItem(index, { ...items[index], [key]: v });
  const removeItem = (index: number) => onChange(items.filter((_, i) => i !== index));
  const addItem = () => onChange([...items, def.newItem()]);

  return (
    <div className="mt-1">
      <div className="mb-2 flex items-center justify-between">
        <span className="text-xs font-black text-ink-700">
          {def.label}
          <span className="ms-1.5 rounded-full bg-ink-100 px-2 py-0.5 text-[10px] font-bold text-ink-500">
            {items.length}
          </span>
        </span>
        <button
          type="button"
          onClick={addItem}
          className="flex items-center gap-1 rounded-lg bg-primary-50 px-2.5 py-1.5 text-[11px] font-black text-primary-700 transition hover:bg-primary-100"
        >
          <Plus className="size-3.5" />
          {def.addLabel}
        </button>
      </div>

      <div className="space-y-2.5">
        {items.map((item, i) => (
          <div key={i} className="relative rounded-xl border border-ink-200 bg-ink-50/50 p-3">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-[11px] font-black text-ink-500">
                {isPrimitive
                  ? `عنصر ${i + 1}`
                  : item.title || item.name || item.question || `عنصر ${i + 1}`}
              </span>
              <button
                type="button"
                onClick={() => removeItem(i)}
                title="حذف"
                className="flex size-6 items-center justify-center rounded-md text-ink-400 transition hover:bg-red-50 hover:text-red-600"
              >
                <Trash2 className="size-3.5" />
              </button>
            </div>

            {isPrimitive ? (
              <Input value={String(item)} onChange={(e) => updateItem(i, e.target.value)} />
            ) : (
              <div className="space-y-2.5">
                {def.itemFields.map((f) => (
                  <FControl
                    key={f.key}
                    field={f}
                    value={item[f.key]}
                    onChange={(v) => updateField(i, f.key, v)}
                  />
                ))}
              </div>
            )}
          </div>
        ))}

        {items.length === 0 && (
          <p className="rounded-xl border border-dashed border-ink-200 py-4 text-center text-[11px] text-ink-400">
            لا توجد عناصر بعد — أضف الأول
          </p>
        )}
      </div>
    </div>
  );
}
