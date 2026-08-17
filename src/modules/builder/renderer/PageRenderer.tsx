import type { CSSProperties, FC } from 'react';
import type { DesignSettings, FontKey, LandingPage, RadiusKey } from '../../../core/types/models';
import { sectionRegistry } from '../sections/registry';

/**
 * مُعرض الصفحة — يحوّل LandingPage إلى واجهة كاملة.
 * يفصل التصميم عبر متغيرات CSS في الجذر، فيورثها كل
 * قسم تلقائيًا مهما أضفنا أنواعًا جديدة لاحقًا.
 */

const radiusMap: Record<RadiusKey, string> = {
  none: '6px',
  sm: '10px',
  lg: '18px',
  xl: '28px',
};

const fontMap: Record<FontKey, { display: string; body: string }> = {
  tajawal: { display: '"Cairo", "Tajawal", sans-serif', body: '"Tajawal", sans-serif' },
  cairo: { display: '"Cairo", sans-serif', body: '"Cairo", sans-serif' },
  almarai: { display: '"Almarai", sans-serif', body: '"Almarai", sans-serif' },
  changa: { display: '"Changa", sans-serif', body: '"Changa", sans-serif' },
};

export function computePageVars(design: DesignSettings): CSSProperties {
  const dark = design.mode === 'dark';
  const fonts = fontMap[design.font] ?? fontMap.tajawal;
  return {
    '--pg-primary': design.primaryColor,
    '--pg-bg': dark ? '#0d0b1c' : '#ffffff',
    '--pg-surface': dark ? '#171430' : '#f7f6fb',
    '--pg-text': dark ? '#f4f2ff' : '#191530',
    '--pg-muted': dark ? '#a49ec4' : '#645f7f',
    '--pg-border': dark ? 'rgba(255,255,255,0.09)' : 'rgba(23,20,43,0.09)',
    '--pg-radius': radiusMap[design.radius] ?? radiusMap.lg,
    '--pg-font-display': fonts.display,
    '--pg-font-body': fonts.body,
  } as CSSProperties;
}

export const PageRenderer: FC<{ page: LandingPage }> = ({ page }) => {
  const vars = computePageVars(page.design);
  const enabled = page.sections.filter((s) => s.enabled);
  const heroContent = page.sections.find((s) => s.type === 'hero')?.content;

  return (
    <div
      style={{
        ...vars,
        background: 'var(--pg-bg)',
        color: 'var(--pg-text)',
        fontFamily: 'var(--pg-font-body)',
        transition: 'background .25s ease, color .25s ease',
      }}
      className="min-h-full w-full"
    >
      {/* شريط علوي بسيط */}
      <nav className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-5">
        <span className="flex items-center gap-2 font-black" style={{ fontFamily: 'var(--pg-font-display)' }}>
          <span
            className="flex size-8 items-center justify-center text-sm text-white"
            style={{ background: 'var(--pg-primary)', borderRadius: 'calc(var(--pg-radius) * 0.6)' }}
          >
            {page.title.charAt(0)}
          </span>
          {page.title}
        </span>
        {heroContent?.ctaText && page.sections.find((s) => s.type === 'hero')?.enabled && (
          <a
            href={heroContent.ctaUrl || '#'}
            className="px-4 py-2 text-sm font-black text-white transition hover:opacity-90"
            style={{ background: 'var(--pg-primary)', borderRadius: 'calc(var(--pg-radius) * 0.7)' }}
          >
            {heroContent.ctaText}
          </a>
        )}
      </nav>

      {enabled.map((section) => {
        const def = sectionRegistry[section.type];
        if (!def) return null;
        const content =
          section.type === 'footer' ? { ...section.content, brand: page.title } : section.content;
        const Renderer = def.Renderer;
        return <Renderer key={section.id} content={content} />;
      })}
    </div>
  );
};
