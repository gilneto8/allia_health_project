'use client';

import { useState, useEffect } from 'react';
import PatientForm from '@/components/PatientForm';
import PatientsList from '@/components/PatientsList';
import styles from './page.module.css';

interface Patient {
  id: string;
  name: string;
  date_of_birth: string;
  created_at: string;
  updated_at: string;
}

export default function Home() {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchPatients();
  }, []);

  const fetchPatients = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/patients');

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || 'Failed to fetch patients');
      }

      const data = await response.json();
      setPatients(data.data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  const handlePatientCreated = () => {
    // Refresh the patients list after creating a new patient
    fetchPatients();
  };

  return (
    <div className={styles.container}>
      <main className={styles.main}>
        <header className={styles.header}>
          <h1 className={styles.title}>Patient Notes System</h1>
          <p className={styles.description}>
            Manage patients and their medical notes
          </p>
        </header>

        <PatientForm onPatientCreated={handlePatientCreated} />

        {error && (
          <div className={styles.error}>
            <p>{error}</p>
            <button onClick={fetchPatients} className={styles.retryButton}>
              Retry
            </button>
          </div>
        )}

        <PatientsList patients={patients} loading={loading} onUpdate={fetchPatients} />
      </main>
    </div>
  );
}
