'use client';

import React, { createContext, useCallback, useContext, useEffect, useId, useMemo, useRef, useState } from 'react';

/* ---------- Button ---------- */
type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';
type ButtonSize = 'sm' | 'md';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
}

const buttonBase: React.CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: 'var(--space-2)',
  border: '1px solid transparent',
  borderRadius: 'var(--radius-1)',
  fontFamily: 'inherit',
  fontWeight: 600,
  cursor: 'pointer',
  transition: 'background var(--motion-fast) ease, border-color var(--motion-fast) ease, color var(--motion-fast) ease',
};

function buttonStyle(variant: ButtonVariant, size: ButtonSize): React.CSSProperties {
  const pad = size === 'sm' ? '6px 10px' : '9px 14px';
  const fontSize = size === 'sm' ? 'var(--text-sm)' : 'var(--text-md)';
  const base: React.CSSProperties = { ...buttonBase, padding: pad, fontSize };
  switch (variant) {
    case 'primary':
      return { ...base, background: 'var(--accent)', color: '#fff' };
    case 'secondary':
      return { ...base, background: 'var(--surface)', color: 'var(--text)', borderColor: 'var(--border)', boxShadow: 'var(--shadow-1)' };
    case 'danger':
      return { ...base, background: 'var(--danger)', color: '#fff' };
    case 'ghost':
    default:
      return { ...base, background: 'transparent', color: 'var(--text)' };
  }
}

export function Button({ variant = 'primary', size = 'md', loading = false, disabled, children, style, ...rest }: ButtonProps) {
  const isDisabled = disabled === true || loading;
  return (
    <button
      {...rest}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      style={{ ...buttonStyle(variant, size), opacity: isDisabled ? 0.6 : 1, cursor: isDisabled ? 'not-allowed' : 'pointer', ...style }}
    >
      {loading ? <Spinner /> : null}
      {children}
    </button>
  );
}

export function Spinner() {
  return (
    <span
      aria-hidden="true"
      style={{
        width: 12, height: 12, borderRadius: '50%',
        border: '2px solid currentColor', borderTopColor: 'transparent',
        display: 'inline-block', animation: 'spin 700ms linear infinite',
      }}
    />
  );
}

/* ---------- Field / Input ---------- */
export interface FieldProps {
  label: string;
  hint?: string;
  error?: string;
  children: (id: string, describedBy: string | undefined) => React.ReactNode;
}

export function Field({ label, hint, error, children }: FieldProps) {
  const id = useId();
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(' ') || undefined;
  return (
    <div style={{ display: 'grid', gap: 'var(--space-1)' }}>
      <label htmlFor={id} style={{ fontSize: 'var(--text-sm)', fontWeight: 600 }}>{label}</label>
      {children(id, describedBy)}
      {hint ? <span id={hintId} style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>{hint}</span> : null}
      {error ? <span id={errorId} role="alert" style={{ fontSize: 'var(--text-xs)', color: 'var(--danger)' }}>{error}</span> : null}
    </div>
  );
}

export const inputStyle: React.CSSProperties = {
  width: '100%',
  padding: '9px 12px',
  borderRadius: 'var(--radius-1)',
  border: '1px solid var(--border)',
  background: 'var(--surface)',
  color: 'var(--text)',
  fontFamily: 'inherit',
  fontSize: 'var(--text-md)',
};

export function Input(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return <input {...props} style={{ ...inputStyle, ...props.style }} />;
}

export function Select({ options, ...props }: React.SelectHTMLAttributes<HTMLSelectElement> & { options: string[] }) {
  return (
    <select {...props} style={{ ...inputStyle, ...props.style }}>
      {options.map((o) => <option key={o} value={o}>{o}</option>)}
    </select>
  );
}

/* ---------- Card / Badge ---------- */
export function Card({ title, children, actions }: { title: string; children: React.ReactNode; actions?: React.ReactNode }) {
  return (
    <section style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 'var(--radius-2)', boxShadow: 'var(--shadow-1)', padding: 'var(--space-4)' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 'var(--space-3)', marginBottom: 'var(--space-3)' }}>
        <h3 style={{ margin: 0, fontSize: 'var(--text-lg)', lineHeight: 'var(--leading-tight)' }}>{title}</h3>
        {actions}
      </header>
      {children}
    </section>
  );
}

export function Badge({ tone = 'neutral', children }: { tone?: 'neutral' | 'success' | 'danger' | 'warning'; children: React.ReactNode }) {
  const map: Record<string, string> = {
    neutral: 'var(--surface-2)',
    success: 'rgba(30,127,79,0.12)',
    danger: 'rgba(192,57,43,0.12)',
    warning: 'rgba(168,107,0,0.14)',
  };
  const text: Record<string, string> = {
    neutral: 'var(--text-muted)',
    success: 'var(--success)',
    danger: 'var(--danger)',
    warning: 'var(--warning)',
  };
  return (
    <span style={{ background: map[tone], color: text[tone], borderRadius: 999, padding: '2px 8px', fontSize: 'var(--text-xs)', fontWeight: 600 }}>
      {children}
    </span>
  );
}

/* ---------- Tabs ---------- */
export function Tabs({ tabs, value, onChange }: { tabs: string[]; value: string; onChange: (next: string) => void }) {
  return (
    <div role="tablist" aria-label="Sections" style={{ display: 'flex', gap: 'var(--space-1)', borderBottom: '1px solid var(--border)' }}>
      {tabs.map((tab) => {
        const selected = tab === value;
        return (
          <button
            key={tab}
            role="tab"
            aria-selected={selected}
            onClick={() => onChange(tab)}
            style={{
              background: 'transparent', border: 'none', borderBottom: selected ? '2px solid var(--accent)' : '2px solid transparent',
              color: selected ? 'var(--text)' : 'var(--text-muted)', font: 'inherit', fontWeight: 600,
              padding: 'var(--space-2) var(--space-3)', cursor: 'pointer',
            }}
          >
            {tab}
          </button>
        );
      })}
    </div>
  );
}

/* ---------- Dialog ---------- */
export function Dialog({ open, title, onClose, children }: { open: boolean; title: string; onClose: () => void; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    ref.current?.focus();
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(10,14,20,0.45)', display: 'grid', placeItems: 'center', padding: 'var(--space-4)' }}>
      <div
        role="dialog" aria-modal="true" aria-label={title} tabIndex={-1} ref={ref}
        style={{ width: 'min(520px, 100%)', background: 'var(--surface)', borderRadius: 'var(--radius-2)', boxShadow: 'var(--shadow-3)', padding: 'var(--space-5)' }}
      >
        <h2 style={{ margin: 0, fontSize: 'var(--text-xl)' }}>{title}</h2>
        <div style={{ marginTop: 'var(--space-3)' }}>{children}</div>
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 'var(--space-2)', marginTop: 'var(--space-5)' }}>
          <Button variant="secondary" onClick={onClose}>Close</Button>
        </div>
      </div>
    </div>
  );
}

/* ---------- Toast ---------- */
interface ToastItem { id: number; message: string }
const ToastCtx = createContext<(message: string) => void>(() => undefined);
export function useToast() { return useContext(ToastCtx); }

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<ToastItem[]>([]);
  const push = useCallback((message: string) => {
    const id = Date.now() + Math.random();
    setItems((prev) => [...prev, { id, message }]);
    window.setTimeout(() => setItems((prev) => prev.filter((i) => i.id !== id)), 3200);
  }, []);
  const value = useMemo(() => push, [push]);
  return (
    <ToastCtx.Provider value={value}>
      {children}
      <div aria-live="polite" style={{ position: 'fixed', right: 'var(--space-4)', bottom: 'var(--space-4)', display: 'grid', gap: 'var(--space-2)' }}>
        {items.map((i) => (
          <div key={i.id} style={{ background: 'var(--text)', color: 'var(--bg)', padding: '10px 14px', borderRadius: 'var(--radius-1)', boxShadow: 'var(--shadow-2)', fontSize: 'var(--text-sm)' }}>
            {i.message}
          </div>
        ))}
      </div>
    </ToastCtx.Provider>
  );
}

/* ---------- Table ---------- */
export interface Column<T> { key: string; header: string; render: (row: T) => React.ReactNode }

export function Table<T>({ columns, rows, empty }: { columns: Column<T>[]; rows: T[]; empty: React.ReactNode }) {
  if (rows.length === 0) return <>{empty}</>;
  return (
    <div style={{ overflowX: 'auto' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 'var(--text-sm)' }}>
        <thead>
          <tr>
            {columns.map((c) => (
              <th key={c.key} scope="col" style={{ textAlign: 'left', padding: 'var(--space-2)', borderBottom: '1px solid var(--border)', color: 'var(--text-muted)', fontWeight: 600 }}>
                {c.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr key={index}>
              {columns.map((c) => (
                <td key={c.key} style={{ padding: 'var(--space-2)', borderBottom: '1px solid var(--border)' }}>{c.render(row)}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ---------- Command palette ---------- */
export function CommandPalette({ open, items, onPick, onClose }: { open: boolean; items: string[]; onPick: (item: string) => void; onClose: () => void }) {
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const filtered = items.filter((i) => i.toLowerCase().includes(query.toLowerCase()));
  useEffect(() => { if (open) { setQuery(''); setActive(0); } }, [open]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowDown') { e.preventDefault(); setActive((a) => Math.min(a + 1, Math.max(filtered.length - 1, 0))); }
      if (e.key === 'ArrowUp') { e.preventDefault(); setActive((a) => Math.max(a - 1, 0)); }
      if (e.key === 'Enter' && filtered[active]) { e.preventDefault(); onPick(filtered[active] as string); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, filtered, active, onPick, onClose]);
  if (!open) return null;
  return (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(10,14,20,0.45)', display: 'grid', placeItems: 'start center', paddingTop: '12vh' }}>
      <div role="dialog" aria-modal="true" aria-label="Command palette" style={{ width: 'min(560px, 92vw)', background: 'var(--surface)', borderRadius: 'var(--radius-2)', boxShadow: 'var(--shadow-3)', padding: 'var(--space-3)' }}>
        <Input autoFocus placeholder="Type a command" value={query} onChange={(e) => { setQuery(e.target.value); setActive(0); }} aria-label="Command query" />
        <ul style={{ listStyle: 'none', margin: 'var(--space-2) 0 0', padding: 0 }}>
          {filtered.map((item, index) => (
            <li key={item}>
              <button
                onClick={() => onPick(item)}
                style={{
                  width: '100%', textAlign: 'left', background: index === active ? 'var(--accent-weak)' : 'transparent',
                  border: 'none', borderRadius: 'var(--radius-1)', padding: 'var(--space-2)', font: 'inherit', cursor: 'pointer', color: 'var(--text)',
                }}
              >
                {item}
              </button>
            </li>
          ))}
          {filtered.length === 0 ? <li style={{ padding: 'var(--space-2)', color: 'var(--text-muted)', fontSize: 'var(--text-sm)' }}>No matching command</li> : null}
        </ul>
      </div>
    </div>
  );
}

/* ---------- States (merged) ---------- */
export function Skeleton({ width = '100%', height = 14 }: { width?: string | number; height?: number }) {
  return (
    <div
      aria-hidden="true"
      style={{
        width, height, borderRadius: 'var(--radius-1)',
        background: 'linear-gradient(90deg, var(--surface-2) 25%, var(--border) 37%, var(--surface-2) 63%)',
        backgroundSize: '400% 100%',
        animation: 'shimmer 1.4s ease infinite',
      }}
    />
  );
}

export function SkeletonBlock() {
  return (
    <div style={{ display: 'grid', gap: 'var(--space-2)' }} aria-busy="true" aria-label="Loading content">
      <Skeleton width="40%" height={18} />
      <Skeleton />
      <Skeleton width="85%" />
      <Skeleton width="60%" />
    </div>
  );
}

export function EmptyState({ title, hint, action }: { title: string; hint?: string; action?: React.ReactNode }) {
  return (
    <div style={{ textAlign: 'center', padding: 'var(--space-6) var(--space-4)', border: '1px dashed var(--border)', borderRadius: 'var(--radius-2)', color: 'var(--text-muted)' }}>
      <p style={{ margin: 0, fontWeight: 600, color: 'var(--text)' }}>{title}</p>
      {hint ? <p style={{ margin: 'var(--space-1) 0 0', fontSize: 'var(--text-sm)' }}>{hint}</p> : null}
      {action ? <div style={{ marginTop: 'var(--space-3)' }}>{action}</div> : null}
    </div>
  );
}

export function InlineError({ message, onRetry }: { message: string; onRetry?: () => void }) {
  return (
    <div role="alert" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 'var(--space-3)', background: 'rgba(192,57,43,0.08)', border: '1px solid rgba(192,57,43,0.3)', color: 'var(--danger)', borderRadius: 'var(--radius-1)', padding: 'var(--space-2) var(--space-3)', fontSize: 'var(--text-sm)' }}>
      <span>{message}</span>
      {onRetry ? (
        <button onClick={onRetry} style={{ background: 'transparent', border: '1px solid currentColor', color: 'inherit', borderRadius: 'var(--radius-1)', padding: '2px 8px', font: 'inherit', cursor: 'pointer' }}>
          Retry
        </button>
      ) : null}
    </div>
  );
}
