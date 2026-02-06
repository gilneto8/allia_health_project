'use client';

import { useEffect, useState } from 'react';
import NoteForm from '@/components/NoteForm';
import NotesList from '@/components/NotesList';
import Link from 'next/link';
import styles from './page.module.css';

interface Note {
  id: string;
  patient_id: string;
  content: string;
  created_at: string;
}

export default function PatientNotesPage({
  params,
}: {
  params: Promise<{ patientId: string }>;
}) {
  const [patientId, setPatientId] = useState<string>('');
  const [notes, setNotes] = useState<Note[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    params.then((p) => setPatientId(p.patientId));
  }, [params]);

  useEffect(() => {
    if (!patientId) return;
    fetchNotes();
  }, [patientId]);

  const fetchNotes = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch(`/api/notes/${patientId}`);
      if (!response.ok) {
        throw new Error('Failed to fetch notes');
      }
      const data = await response.json();
      setNotes(data.data);
    } catch (err) {
      console.error('Error fetching notes:', err);
      setError('Failed to load notes');
    } finally {
      setLoading(false);
    }
  };

  const handleNoteCreated = () => {
    fetchNotes();
  };

  if (!patientId) {
    return (
      <div className={styles.container}>
        <div className={styles.loading}>Loading...</div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <Link href="/" className={styles.backLink}>
          ← Back
        </Link>
        <h1 className={styles.title}>Patient Notes</h1>
        <p className={styles.patientId}>Patient ID: {patientId}</p>
      </header>

      {error && <div className={styles.error}>{error}</div>}

      <main className={styles.main}>
        <NoteForm patientId={patientId} onNoteCreated={handleNoteCreated} />
        <NotesList notes={notes} loading={loading} />
      </main>
    </div>
  );
}
