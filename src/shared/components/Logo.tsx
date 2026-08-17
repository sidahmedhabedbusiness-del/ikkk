import { Rocket } from 'lucide-react';
import { APP_NAME } from '../../core/config/app';

export function Logo({
  size = 'md',
  withText = true,
  light = false,
}: {
  size?: 'sm' | 'md' | 'lg';
  withText?: boolean;
  light?: boolean;
}) {
  const box = size === 'lg' ? 'size-11' : size === 'sm' ? 'size-7 rounded-lg' : 'size-9 rounded-xl';
  const icon = size === 'lg' ? 'size-6' : size === 'sm' ? 'size-4' : 'size-5';
  const text = size === 'lg' ? 'text-2xl' : size === 'sm' ? 'text-base' : 'text-xl';

  return (
    <span className="inline-flex items-center gap-2.5">
      <span
        className={`flex shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary-400 via-primary-600 to-fuchsia-600 text-white shadow-lg shadow-primary-600/30 ${box}`}
      >
        <Rocket className={icon} strokeWidth={2.4} />
      </span>
      {withText && (
        <span className={`font-display font-black tracking-tight ${text} ${light ? 'text-white' : 'text-ink-900'}`}>
          {APP_NAME}
        </span>
      )}
    </span>
  );
}
