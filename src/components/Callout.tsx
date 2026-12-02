import type { ReactNode } from 'react';
import { Info, Lightbulb, TriangleAlert } from 'lucide-react';

interface CalloutProps {
  kind?: 'info' | 'warning' | 'tip';
  title: string;
  children: ReactNode;
}

const icons = { info: Info, warning: TriangleAlert, tip: Lightbulb } as const;

export function Callout({ kind = 'info', title, children }: CalloutProps) {
  const Icon = icons[kind];
  return (
    <aside className={`callout callout-${kind}`}>
      <Icon size={22} aria-hidden="true" className="callout-icon" />
      <div>
        <p className="callout-title">{title}</p>
        <div className="callout-body">{children}</div>
      </div>
    </aside>
  );
}
