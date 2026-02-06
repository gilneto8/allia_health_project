'use client';

import { useState } from 'react';
import styles from './PatientEditModal.module.css';

interface Patient {
  id: string;
  name: string;
  date_of_birth: string;
}

interface PatientEditModalProps {
  patient: Patient;
  isOpen: boolean;
  onClose: () => void;
  onSave: (updatedData: { name?: string; dateOfBirth?: string }) => Promise<void>;
}

export default function PatientEditModal({ patient, isOpen, onClose, onSave }: PatientEditModalProps) {
  const [name, setName] = useState(patient.name);
  const [dateOfBirth, setDateOfBirth] = useState(patient.date_of_birth.split('T')[0]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const updates: { name?: string; dateOfBirth?: string } = {};

      if (name !== patient.name) {
        updates.name = name;
      }

      if (dateOfBirth !== patient.date_of_birth.split('T')[0]) {
        updates.dateOfBirth = dateOfBirth;
      }

      await onSave(updates);
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update patient');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <h2 className={styles.title}>Edit Patient</h2>

        <form onSubmit={handleSubmit}>
          <div className={styles.formGroup}>
            <label htmlFor="edit-name" className={styles.label}>
              Full Name
            </label>
            <input
              type="text"
              id="edit-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className={styles.input}
              disabled={loading}
              maxLength={255}
            />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="edit-dob" className={styles.label}>
              Date of Birth
            </label>
            <input
              type="date"
              id="edit-dob"
              value={dateOfBirth}
              onChange={(e) => setDateOfBirth(e.target.value)}
              className={styles.input}
              disabled={loading}
              max={new Date().toISOString().split('T')[0]}
            />
          </div>

          {error && <div className={styles.error}>{error}</div>}

          <div className={styles.actions}>
            <button type="button" onClick={onClose} className={styles.cancelButton} disabled={loading}>
              Cancel
            </button>
            <button type="submit" className={styles.saveButton} disabled={loading}>
              {loading ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
