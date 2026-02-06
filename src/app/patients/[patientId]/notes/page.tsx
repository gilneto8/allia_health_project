'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import NoteForm from '@/components/NoteForm';
import NotesList from '@/components/NotesList';
import styles from './page.module.css';

interface Note {
  id: string;
  patient_id: string;
  content: string;
  created_at: string;
  updated_at: string;
}

interface Patient {
  id: string;
  name: string;
  date_of_birth: string;
  created_at: string;
  updated_at: string;
}

interface PageProps {
  params: Promise<{ patientId: string }>;
}

export default function PatientNotesPage({ params }: PageProps) {
  const [patientId, setPatientId] = useState<string>('');
  const [patient, setPatient] = useState<Patient | null>(null);
  const [notes, setNotes] = useState<Note[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    params.then((p) => setPatientId(p.patientId));
  }, [params]);

  useEffect(() => {
    if (!patientId) return;

    fetchPatientAndNotes();
  }, [patientId]);

  const fetchPatientAndNotes = async () => {
    if (!patientId) return;

    setLoading(true);
    setError(null);

    try {
      const patientResponse = await fetch(`/api/patients/${patientId}`);
      if (!patientResponse.ok) {
        throw new Error('Patient not found');
      }
      const patientData = await patientResponse.json();
      setPatient(patientData.data);

      const notesResponse = await fetch(`/api/notes/${patientId}`);
      if (!notesResponse.ok) {
        throw new Error('Failed to fetch notes');
      }
      const notesData = await notesResponse.json();
      setNotes(notesData.data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  const handleNoteCreated = () => {
    fetchPatientAndNotes();
  };

  const calculateAge = (dob: string): number => {
    const birthDate = new Date(dob);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age;
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('en-US', {
      dateStyle: 'medium',
    }).format(date);
  };

  if (!patientId) {
    return (
      <div className={styles.container}>
        <div className={styles.loading}>Loading...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className={styles.container}>
        <div className={styles.error}>
          <p>{error}</p>
          <Link href="/" className={styles.backLink}>
            ← Back to Patients
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <Link href="/" className={styles.backLink}>
          ← Back to Patients
        </Link>

        {loading ? (
          <div className={styles.loading}>Loading patient...</div>
        ) : patient ? (
          <>
            <h1 className={styles.title}>{patient.name}</h1>
            <div className={styles.patientInfo}>
              <div className={styles.infoItem}>
                <span className={styles.infoLabel}>Patient ID:</span>
                <span className={styles.infoValue}>{patient.id}</span>
              </div>
              <div className={styles.infoItem}>
                <span className={styles.infoLabel}>Date of Birth:</span>
                <span className={styles.infoValue}>{formatDate(patient.date_of_birth)}</span>
              </div>
              <div className={styles.infoItem}>
                <span className={styles.infoLabel}>Age:</span>
                <span className={styles.infoValue}>{calculateAge(patient.date_of_birth)} years</span>
              </div>
            </div>
          </>
        ) : null}
      </header>

      <main className={styles.main}>
        <NoteForm patientId={patientId} onNoteCreated={handleNoteCreated} />
        <NotesList notes={notes} loading={loading} onUpdate={fetchPatientAndNotes} />
      </main>
    </div>
  );
}
