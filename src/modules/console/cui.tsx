import type { ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';

/** مكونات خاصة بوحدة التحكم الداكنة */

export function Card({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className={`rounded-2xl border border-white/10 bg-white/[0.04] ${className}`}>{children}</div>
  );
}

export function StatCard({
  icon: Icon,
  label,
  value,
  tone,
}: {
  icon: LucideIcon;
  label: string;
  value: number;
  tone: string;
}) {
  return (
    <Card className="flex items-center gap-4 p-5">
      <span className={`flex size-12 shrink-0 items-center justify-center rounded-2xl ${tone}`}>
        <Icon className="size-6" />
      </span>
      <span>
        <span className="block font-display text-3xl font-black leading-none text-white">{value}</span>
        <span className="mt-1.5 block text-[11px] font-bold text-white/45">{label}</span>
      </span>
    </Card>
  );
}

export function StatusPill({ published }: { published: boolean }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
        published ? 'bg-emerald-400/15 text-emerald-300' : 'bg-amber-400/15 text-amber-300'
      }`}
    >
      {published ? 'منشورة' : 'مسودة'}
    </span>
  );
}

export function IconBtn({
  title,
  onClick,
  danger = false,
  disabled = false,
  children,
}: {
  title: string;
  onClick: () => void;
  danger?: boolean;
  disabled?: boolean;
  children: ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      title={title}
      disabled={disabled}
      className={`flex size-8 items-center justify-center rounded-lg transition disabled:opacity-40 ${
        danger
          ? 'text-white/40 hover:bg-red-500/15 hover:text-red-300'
          : 'text-white/40 hover:bg-white/10 hover:text-white'
      }`}
    >
      {children}
    </button>
  );
}

const ConsoleBtnTones = {
  primary: 'bg-primary-600 text-white hover:bg-primary-500',
  subtle: 'border border-white/15 text-white/80 hover:bg-white/10',
  danger: 'bg-red-600 text-white hover:bg-red-500',
};

export function ConsoleBtn({
  onClick,
  tone = 'subtle',
  className = '',
  children,
}: {
  onClick: () => void;
  tone?: keyof typeof ConsoleBtnTones;
  className?: string;
  children: ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold transition ${ConsoleBtnTones[tone]} ${className}`}
    >
      {children}
    </button>
  );
}
