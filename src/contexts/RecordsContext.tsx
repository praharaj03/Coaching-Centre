'use client';

import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { useAuth } from './AuthContext';
import { emptyRecords, type CentreRecords } from '@/lib/records';
import type { RecordAction } from '@/lib/record-actions';

interface RecordsContextType extends CentreRecords {
  isLoading: boolean; isSaving: boolean; error: string;
  refresh: () => Promise<void>;
  mutate: (action: RecordAction) => Promise<boolean>;
}
const RecordsContext = createContext<RecordsContextType | undefined>(undefined);

export function RecordsProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const [records, setRecords] = useState<CentreRecords>(emptyRecords);
  const [isLoading, setIsLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState('');
  const saving = useRef(false);
  const generation = useRef(0);
  const invalidate = useCallback(() => { generation.current++; }, []);
  const refresh = useCallback(async () => {
    if (!user) return;
    const current = ++generation.current;
    setIsLoading(true);
    setError('');
    try {
      const response = await fetch('/api/records', { cache: 'no-store' });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message);
      if (current === generation.current) setRecords(previous => data.revision >= previous.revision ? data : previous);
    } catch (error) {
      if (current === generation.current) setError(error instanceof Error ? error.message : 'Could not load records.');
    } finally { if (current === generation.current) setIsLoading(false); }
  }, [user]);

  useEffect(() => {
    if (!user) { generation.current++; setRecords(emptyRecords); setError(''); setIsLoading(false); return; }
    void refresh();
    window.addEventListener('focus', refresh);
    return () => { invalidate(); window.removeEventListener('focus', refresh); };
  }, [user, refresh, invalidate]);

  const mutate = async (action: RecordAction) => {
    if (saving.current) return false;
    saving.current = true;
    setIsSaving(true);
    setError('');
    try {
      const response = await fetch('/api/records', {
        method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(action),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message);
      setRecords(previous => data.revision >= previous.revision ? data : previous);
      return true;
    } catch (error) {
      setError(error instanceof Error ? error.message : 'Could not save your change.');
      return false;
    } finally { saving.current = false; setIsSaving(false); }
  };
  return <RecordsContext.Provider value={{ ...records, isLoading, isSaving, error, refresh, mutate }}>{children}</RecordsContext.Provider>;
}

export function useRecords() {
  const context = useContext(RecordsContext);
  if (!context) throw new Error('useRecords must be used within a RecordsProvider');
  return context;
}
