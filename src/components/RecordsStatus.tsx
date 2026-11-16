'use client';

import { useRecords } from '@/contexts/RecordsContext';

export default function RecordsStatus() {
  const { error, isLoading, isSaving, refresh } = useRecords();
  if (error) return <div role="alert" className="error-message mb-6">
    <p>{error}</p><button onClick={() => void refresh()} className="mt-2 underline">Reload records</button>
  </div>;
  if (isLoading || isSaving) return <p role="status" className="records-loading"><span className="status-dot" />{isSaving ? 'Saving change…' : 'Loading records…'}</p>;
  return null;
}
