'use client';

/* useUndoRedo */

import { useCallback, useEffect, useState } from 'react';

export interface UndoState<T> {
  present: T;
  canUndo: boolean;
  canRedo: boolean;
  set: (next: T) => void;
  undo: () => void;
  redo: () => void;
  reset: (next: T) => void;
}

export function useUndoRedo<T>(initial: T): UndoState<T> {
  const [past, setPast] = useState<T[]>([]);
  const [present, setPresent] = useState<T>(initial);
  const [future, setFuture] = useState<T[]>([]);

  const set = useCallback((next: T) => {
    setPast((p) => [...p, present]);
    setPresent(next);
    setFuture([]);
  }, [present]);

  const undo = useCallback(() => {
    setPast((p) => {
      if (p.length === 0) return p;
      const previous = p[p.length - 1] as T;
      setFuture((f) => [present, ...f]);
      setPresent(previous);
      return p.slice(0, -1);
    });
  }, [present]);

  const redo = useCallback(() => {
    setFuture((f) => {
      if (f.length === 0) return f;
      const next = f[0] as T;
      setPast((p) => [...p, present]);
      setPresent(next);
      return f.slice(1);
    });
  }, [present]);

  const reset = useCallback((next: T) => { setPast([]); setPresent(next); setFuture([]); }, []);

  return { present, canUndo: past.length > 0, canRedo: future.length > 0, set, undo, redo, reset };
}

/* useShortcuts */


export interface Shortcut {
  key: string;
  mod?: boolean;
  shift?: boolean;
  run: () => void;
  when?: () => boolean;
}

export function useShortcuts(shortcuts: Shortcut[]) {
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const typing = target !== null && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable);
      for (const s of shortcuts) {
        const modOk = s.mod === true ? (event.metaKey || event.ctrlKey) : !(event.metaKey || event.ctrlKey);
        const shiftOk = s.shift === true ? event.shiftKey : true;
        if (modOk && shiftOk && event.key.toLowerCase() === s.key.toLowerCase()) {
          if (typing && s.mod !== true) continue;
          if (s.when !== undefined && !s.when()) continue;
          event.preventDefault();
          s.run();
          return;
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [shortcuts]);
}

/* useDraft */


export function useDraft<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(initial);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(key);
      if (raw !== null) setValue(JSON.parse(raw) as T);
    } catch {
      /* a corrupt draft must not break the app */
    }
    setLoaded(true);
  }, [key]);

  useEffect(() => {
    if (!loaded) return;
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* storage can be full or blocked; the app keeps working */
    }
  }, [key, value, loaded]);

  const clear = useCallback(() => {
    try { window.localStorage.removeItem(key); } catch { /* ignore */ }
    setValue(initial);
  }, [key, initial]);

  return { value, setValue, clear, loaded };
}

/* useMediaQuery */


export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(false);
  useEffect(() => {
    const list = window.matchMedia(query);
    const update = () => setMatches(list.matches);
    update();
    list.addEventListener('change', update);
    return () => list.removeEventListener('change', update);
  }, [query]);
  return matches;
}

export const breakpoints = { sm: 480, md: 768, lg: 1024, xl: 1440 } as const;
