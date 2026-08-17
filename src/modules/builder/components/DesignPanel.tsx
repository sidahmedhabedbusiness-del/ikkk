import { Check, Moon, Sun } from 'lucide-react';
import type { DesignSettings, FontKey, RadiusKey } from '../../../core/types/models';
import { COLOR_PRESETS } from '../../../core/config/app';

/** لوحة التصميم: لون / وضع / خط / استدارة — تنعكس فورًا على المعاينة */

const fonts: { key: FontKey; label: string; family: string }[] = [
  { key: 'tajawal', label: 'تجوّل', family: 'Tajawal' },
  { key: 'cairo', label: 'القاهرة', family: 'Cairo' },
  { key: 'almarai', label: 'المراعي', family: 'Almarai' },
  { key: 'changa', label: 'تشانجا', family: 'Changa' },
];

const radii: { key: RadiusKey; label: string; px: number }[] = [
  { key: 'none', label: 'حادة', px: 6 },
  { key: 'sm', label: 'ناعمة', px: 10 },
  { key: 'lg', label: 'مستديرة', px: 18 },
  { key: 'xl', label: 'ممتلئة', px: 28 },
];

function PanelLabel({ children }: { children: string }) {
  return <p className="mb-2.5 text-xs font-black text-ink-700">{children}</p>;
}

export function DesignPanel({
  design,
  onChange,
}: {
  design: DesignSettings;
  onChange: (patch: Partial<DesignSettings>) => void;
}) {
  return (
    <div className="space-y-7">
      {/* اللون */}
      <section>
        <PanelLabel>اللون الرئيسي</PanelLabel>
        <div className="flex flex-wrap items-center gap-2.5">
          {COLOR_PRESETS.map((color) => (
            <button
              key={color}
              type="button"
              title={color}
              onClick={() => onChange({ primaryColor: color })}
              className="flex size-9 items-center justify-center rounded-full transition-transform hover:scale-110"
              style={{
                background: color,
                boxShadow: design.primaryColor === color ? `0 0 0 3px #fff, 0 0 0 5px ${color}` : undefined,
              }}
            >
              {design.primaryColor === color && <Check className="size-4 text-white" />}
            </button>
          ))}
          <label
            className="relative flex size-9 cursor-pointer items-center justify-center overflow-hidden rounded-full border-2 border-dashed border-ink-300"
            title="لون مخصص"
          >
            <input
              type="color"
              value={design.primaryColor}
              onChange={(e) => onChange({ primaryColor: e.target.value })}
              className="absolute inset-0 size-full cursor-pointer opacity-0"
            />
            <span className="size-5 rounded-full" style={{ background: design.primaryColor }} />
          </label>
        </div>
      </section>

      {/* الوضع */}
      <section>
        <PanelLabel>نمط الصفحة</PanelLabel>
        <div className="grid grid-cols-2 gap-2.5">
          {(
            [
              { key: 'light', label: 'فاتح', icon: Sun, bg: '#ffffff', fg: '#191530' },
              { key: 'dark', label: 'داكن', icon: Moon, bg: '#0d0b1c', fg: '#f4f2ff' },
            ] as const
          ).map((m) => {
            const Icon = m.icon;
            const active = design.mode === m.key;
            return (
              <button
                key={m.key}
                type="button"
                onClick={() => onChange({ mode: m.key })}
                className={`rounded-2xl border-2 p-3 text-right transition ${
                  active ? 'border-primary-500 bg-primary-50/60' : 'border-ink-200 bg-white hover:border-ink-300'
                }`}
              >
                <span
                  className="mb-2.5 flex h-10 items-center justify-center rounded-lg"
                  style={{ background: m.bg }}
                >
                  <Icon className="size-5" style={{ color: m.fg }} />
                </span>
                <span className="flex items-center justify-between text-xs font-black text-ink-800">
                  {m.label}
                  {active && <Check className="size-4 text-primary-600" />}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* الخط */}
      <section>
        <PanelLabel>خط الصفحة</PanelLabel>
        <div className="space-y-2">
          {fonts.map((f) => {
            const active = design.font === f.key;
            return (
              <button
                key={f.key}
                type="button"
                onClick={() => onChange({ font: f.key })}
                className={`flex w-full items-center justify-between rounded-2xl border-2 px-4 py-3 transition ${
                  active ? 'border-primary-500 bg-primary-50/60' : 'border-ink-200 bg-white hover:border-ink-300'
                }`}
              >
                <span>
                  <span className="block text-right text-sm font-black text-ink-900" style={{ fontFamily: f.family }}>
                    {f.label}
                  </span>
                  <span className="block text-right text-[11px] text-ink-400" style={{ fontFamily: f.family }}>
                    نص تجريبي： صفحة هبوط عربية
                  </span>
                </span>
                {active && <Check className="size-4 text-primary-600" />}
              </button>
            );
          })}
        </div>
      </section>

      {/* الاستدارة */}
      <section>
        <PanelLabel>استدارة الزوايا</PanelLabel>
        <div className="grid grid-cols-4 gap-2">
          {radii.map((r) => {
            const active = design.radius === r.key;
            return (
              <button
                key={r.key}
                type="button"
                onClick={() => onChange({ radius: r.key })}
                className={`rounded-xl border-2 py-2.5 transition ${
                  active ? 'border-primary-500 bg-primary-50/60' : 'border-ink-200 bg-white hover:border-ink-300'
                }`}
              >
                <span
                  className="mx-auto mb-1.5 block size-6 bg-primary-500/80"
                  style={{ borderRadius: r.px / 1.6 }}
                />
                <span className="block text-[10px] font-black text-ink-700">{r.label}</span>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
