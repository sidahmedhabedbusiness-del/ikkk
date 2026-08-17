import { ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import type { LandingPage, SectionType } from '../../../core/types/models';
import { sectionRegistry } from '../sections/registry';
import { Switch } from '../../../shared/components/ui';
import { FControl, LControl } from './FieldControls';

/** لوحة المحتوى: قائمة الأقسام مع تفعيل/تعطيل وحقول كل قسم */
export function ContentPanel({
  page,
  expanded,
  onExpand,
  onContentChange,
  onToggle,
}: {
  page: LandingPage;
  expanded: SectionType | null;
  onExpand: (type: SectionType | null) => void;
  onContentChange: (sectionId: string, key: string, value: any) => void;
  onToggle: (sectionId: string, enabled: boolean) => void;
}) {
  return (
    <div className="space-y-3">
      {page.sections.map((section) => {
        const def = sectionRegistry[section.type];
        if (!def) return null;
        const Icon = def.icon;
        const isOpen = expanded === section.type;

        return (
          <div
            key={section.id}
            className={`overflow-hidden rounded-2xl border bg-white transition ${
              section.enabled ? 'border-ink-200' : 'border-ink-100 opacity-80'
            }`}
          >
            <div className="flex items-center gap-3 px-4 py-3">
              <span
                className={`flex size-9 shrink-0 items-center justify-center rounded-xl transition ${
                  section.enabled ? 'bg-primary-50 text-primary-600' : 'bg-ink-100 text-ink-400'
                }`}
              >
                <Icon className="size-[18px]" />
              </span>
              <button
                type="button"
                onClick={() => onExpand(isOpen ? null : section.type)}
                className="flex min-w-0 flex-1 items-center justify-between gap-2 text-right"
              >
                <span className="min-w-0">
                  <span className="block truncate text-[13px] font-black text-ink-900">{def.label}</span>
                  <span className="block truncate text-[11px] text-ink-400">{def.description}</span>
                </span>
                <ChevronDown
                  className={`size-4 shrink-0 text-ink-400 transition-transform duration-200 ${isOpen ? '-rotate-180' : ''}`}
                />
              </button>
              <Switch checked={section.enabled} onChange={(v) => onToggle(section.id, v)} srLabel={def.label} />
            </div>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="space-y-4 border-t border-ink-100 p-4">
                    {def.fields.map((field) => (
                      <FControl
                        key={field.key}
                        field={field}
                        value={section.content[field.key]}
                        onChange={(v) => onContentChange(section.id, field.key, v)}
                      />
                    ))}
                    {def.lists.map((list) => (
                      <LControl
                        key={list.key}
                        def={list}
                        value={section.content[list.key]}
                        onChange={(items) => onContentChange(section.id, list.key, items)}
                      />
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
