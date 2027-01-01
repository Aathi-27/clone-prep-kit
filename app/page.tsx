'use client';

import { useMemo, useState } from 'react';
import { Badge, Button, Card, CommandPalette, Dialog, Field, Input, Select, Table, Tabs, ToastProvider, useToast, type Column } from '@/components/kit';
import { EmptyState, InlineError, SkeletonBlock } from '@/components/kit';
import { useDraft, useMediaQuery, useShortcuts, useUndoRedo } from '@/hooks';

interface Row { id: number; name: string; state: 'open' | 'done' }

function Workspace() {
  const toast = useToast();
  const [tab, setTab] = useState('Board');
  const [dialogOpen, setDialogOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [loading] = useState(false);
  const [failed, setFailed] = useState(false);
  const wide = useMediaQuery('(min-width: 1024px)');
  const draft = useDraft<string>('clone-prep-note', '');
  const rows = useUndoRedo<Row[]>([
    { id: 1, name: 'Draft the surface map', state: 'open' },
    { id: 2, name: 'Author the token sheet', state: 'done' },
  ]);

  useShortcuts(useMemo(() => [
    { key: 'k', mod: true, run: () => setPaletteOpen(true) },
    { key: 'z', mod: true, run: () => { rows.undo(); toast('Undo'); } },
    { key: 'n', run: () => { rows.set([...(rows.present), { id: Date.now(), name: 'New task', state: 'open' }]); toast('Task added'); } },
  ], [rows, toast]));

  const columns: Column<Row>[] = [
    { key: 'name', header: 'Task', render: (row) => row.name },
    { key: 'state', header: 'State', render: (row) => <Badge tone={row.state === 'done' ? 'success' : 'neutral'}>{row.state}</Badge> },
  ];

  return (
    <main className="kit-shell">
      <header className="kit-row" style={{ justifyContent: 'space-between' }}>
        <div>
          <h1 style={{ margin: 0, fontSize: 'var(--text-2xl)', lineHeight: 'var(--leading-tight)' }}>Clone Prep Kit</h1>
          <p style={{ margin: 'var(--space-1) 0 0', color: 'var(--text-muted)' }}>
            Generic primitives, states and shortcuts. Press <span className="mono">Ctrl/⌘ K</span> for the palette, <span className="mono">N</span> to add, <span className="mono">Ctrl/⌘ Z</span> to undo.
          </p>
        </div>
        <Badge tone="success">clean-room</Badge>
      </header>

      <div className="kit-section">
        <Tabs tabs={['Board', 'States', 'Tokens']} value={tab} onChange={setTab} />
      </div>

      {tab === 'Board' ? (
        <div className="kit-section kit-grid">
          <Card title="Buttons" actions={<Badge>{wide ? 'wide' : 'narrow'}</Badge>}>
            <div className="kit-row">
              <Button onClick={() => toast('Primary action')}>Primary</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="danger" size="sm">Danger</Button>
              <Button loading>Saving</Button>
            </div>
          </Card>

          <Card title="Form" actions={<Button size="sm" variant="secondary" onClick={() => setDialogOpen(true)}>Open dialog</Button>}>
            <div style={{ display: 'grid', gap: 'var(--space-3)' }}>
              <Field label="Task name" hint="Saved locally as you type">
                {(id, describedBy) => (
                  <Input id={id} aria-describedby={describedBy} value={draft.value} onChange={(e) => draft.setValue(e.target.value)} placeholder="e.g. measure the toolbar" />
                )}
              </Field>
              <Field label="Priority" error={failed ? 'Choose a priority before saving' : undefined}>
                {(id, describedBy) => (
                  <Select id={id} aria-describedby={describedBy} options={['Low', 'Normal', 'High']} defaultValue="Normal" />
                )}
              </Field>
              <div className="kit-row">
                <Button size="sm" onClick={() => { setFailed((f) => !f); toast(failed ? 'Validation cleared' : 'Validation shown'); }}>Toggle error</Button>
                <Button size="sm" variant="ghost" onClick={draft.clear}>Clear draft</Button>
              </div>
            </div>
          </Card>

          <Card title="Tasks" actions={<Badge tone={rows.present.length > 0 ? 'neutral' : 'warning'}>{rows.present.length} items</Badge>}>
            <Table columns={columns} rows={rows.present} empty={<EmptyState title="Nothing here yet" hint="Press N to add the first task" />} />
            <div className="kit-row" style={{ marginTop: 'var(--space-3)' }}>
              <Button size="sm" variant="secondary" disabled={!rows.canUndo} onClick={rows.undo}>Undo</Button>
              <Button size="sm" variant="secondary" disabled={!rows.canRedo} onClick={rows.redo}>Redo</Button>
            </div>
          </Card>
        </div>
      ) : null}

      {tab === 'States' ? (
        <div className="kit-section kit-grid">
          <Card title="Loading"><SkeletonBlock /></Card>
          <Card title="Empty"><EmptyState title="No results" hint="Try a different filter" action={<Button size="sm" variant="secondary">Reset filters</Button>} /></Card>
          <Card title="Error">
            <InlineError message="Could not save the draft" onRetry={() => toast('Retrying')} />
          </Card>
          <Card title="Busy button"><div className="kit-row"><Button loading>{loading ? 'Loading' : 'Working'}</Button></div></Card>
        </div>
      ) : null}

      {tab === 'Tokens' ? (
        <div className="kit-section kit-grid">
          <Card title="Type scale">
            <p style={{ fontSize: 'var(--text-2xl)', margin: 0 }}>32 / heading</p>
            <p style={{ fontSize: 'var(--text-xl)', margin: 0 }}>24 / title</p>
            <p style={{ fontSize: 'var(--text-lg)', margin: 0 }}>18 / section</p>
            <p style={{ fontSize: 'var(--text-md)', margin: 0 }}>15 / body</p>
            <p style={{ fontSize: 'var(--text-sm)', margin: 0 }}>13 / meta</p>
            <p style={{ fontSize: 'var(--text-xs)', margin: 0 }}>12 / label</p>
          </Card>
          <Card title="Space scale">
            <div className="kit-row">
              {[4, 8, 12, 16, 24, 32, 48].map((s) => (
                <div key={s} style={{ width: s, height: 32, background: 'var(--accent)', opacity: 0.7, borderRadius: 4 }} title={`${s}px`} />
              ))}
            </div>
          </Card>
          <Card title="Theme">
            <Button size="sm" variant="secondary" onClick={() => {
              const root = document.documentElement;
              const dark = root.getAttribute('data-theme') === 'dark';
              root.setAttribute('data-theme', dark ? 'light' : 'dark');
            }}>Toggle dark mode</Button>
          </Card>
        </div>
      ) : null}

      <Dialog open={dialogOpen} title="Dialog primitive" onClose={() => setDialogOpen(false)}>
        <p style={{ margin: 0, color: 'var(--text-muted)' }}>Escape closes, focus moves in, backdrop dims. Nothing product-specific.</p>
      </Dialog>

      <CommandPalette
        open={paletteOpen}
        items={['Add task', 'Toggle theme', 'Open dialog', 'Reset filters']}
        onPick={(item) => { setPaletteOpen(false); toast(item); }}
        onClose={() => setPaletteOpen(false)}
      />
    </main>
  );
}

export default function Page() {
  return (
    <ToastProvider>
      <Workspace />
    </ToastProvider>
  );
}
