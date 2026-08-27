import type { ReactNode } from 'react';
import { X, Inbox } from 'lucide-react';

export function Card({ children, className = '' }: { children: ReactNode; className?: string }) { return <section className={`card ${className}`}>{children}</section>; }
export function PageHeader({ eyebrow, title, description, action }: { eyebrow?: string; title: string; description?: string; action?: ReactNode }) {
  return <div className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-end"><div>{eyebrow && <p className="eyebrow mb-2">{eyebrow}</p>}<h1 className="page-title">{title}</h1>{description && <p className="mt-2 max-w-2xl text-sm leading-6 text-ink/60">{description}</p>}</div>{action}</div>;
}
export function Badge({ children, tone = 'neutral' }: { children: ReactNode; tone?: 'neutral' | 'good' | 'attention' | 'urgent' | 'demo' }) {
  const colors = { neutral: 'bg-ink/5 text-ink/60', good: 'bg-emerald-100 text-emerald-800', attention: 'bg-amber-100 text-amber-800', urgent: 'bg-red-100 text-red-800', demo: 'bg-[#fff1cf] text-[#7c5717]' };
  return <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider ${colors[tone]}`}>{children}</span>;
}
export function MetricCard({ label, value, unit, detail, icon }: { label: string; value: string | number; unit?: string; detail?: string; icon?: ReactNode }) {
  return <Card className="relative overflow-hidden p-5"><div className="absolute -right-5 -top-5 h-20 w-20 rounded-full bg-forest/[.035]"/><div className="flex items-start justify-between"><p className="text-xs font-bold uppercase tracking-[.12em] text-ink/45">{label}</p><span className="text-forest/55">{icon}</span></div><p className="mt-4 text-3xl font-bold tracking-tight text-ink">{value} {unit && <span className="text-sm font-semibold text-ink/45">{unit}</span>}</p>{detail && <p className="mt-2 text-xs leading-5 text-ink/50">{detail}</p>}</Card>;
}
export function Modal({ open, onClose, title, children }: { open: boolean; onClose: () => void; title: string; children: ReactNode }) {
  if (!open) return null;
  return <div className="fixed inset-0 z-[80] grid place-items-end bg-ink/45 p-0 backdrop-blur-sm md:place-items-center md:p-5" role="dialog" aria-modal="true" aria-label={title} onMouseDown={(event) => event.target === event.currentTarget && onClose()}><section className="max-h-[92vh] w-full overflow-auto rounded-t-[26px] bg-cream p-5 shadow-2xl md:max-w-xl md:rounded-[26px] md:p-7"><div className="mb-6 flex items-center justify-between"><h2 className="font-display text-2xl font-bold">{title}</h2><button className="btn-ghost !min-h-10 !px-3" aria-label="Close" onClick={onClose}><X size={20}/></button></div>{children}</section></div>;
}
export function EmptyState({ title, body, action }: { title: string; body: string; action?: ReactNode }) { return <div className="grid min-h-48 place-items-center rounded-2xl border border-dashed border-ink/15 p-6 text-center"><div><Inbox className="mx-auto text-ink/25"/><h3 className="mt-3 font-semibold">{title}</h3><p className="mx-auto mt-1 max-w-sm text-sm text-ink/50">{body}</p>{action && <div className="mt-4">{action}</div>}</div></div>; }
export function ProgressBar({ value, label }: { value: number; label?: string }) { const safe = Math.max(0, Math.min(100, value)); return <div>{label && <div className="mb-2 flex justify-between text-xs font-semibold text-ink/55"><span>{label}</span><span>{Math.round(safe)}%</span></div>}<div className="h-2 overflow-hidden rounded-full bg-ink/8"><div className="h-full rounded-full bg-forest transition-all" style={{ width: `${safe}%` }}/></div></div>; }
export function FieldError({ message }: { message?: string }) { return message ? <p className="mt-1 text-xs font-medium text-red-700">{message}</p> : null; }
