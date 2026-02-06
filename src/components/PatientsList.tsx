'use client';

import { useState } from 'react';
import Link from 'next/link';
import ConfirmDialog from './ConfirmDialog';
import PatientEditModal from './PatientEditModal';
import styles from './PatientsList.module.css';

interface Patient {
  id: string;
  name: string;
  date_of_birth: string;
  created_at: string;
  updated_at: string;
}

interface PatientsListProps {
  patients: Patient[];
  loading: boolean;
  onUpdate: () => void;
}

export default function PatientsList({ patients, loading, onUpdate }: PatientsListProps) {
  const [deleteConfirm, setDeleteConfirm] = useState<{ open: boolean; patient: Patient | null }>({
    open: false,
    patient: null,
  });
  const [editModal, setEditModal] = useState<{ open: boolean; patient: Patient | null }>({
    open: false,
    patient: null,
  });
  const [deleting, setDeleting] = useState(false);

  if (loading) {
    return (
      <div className={styles.container}>
        <div className={styles.loading}>Loading patients...</div>
      </div>
    );
  }

  if (patients.length === 0) {
    return (
      <div className={styles.container}>
        <div className={styles.empty}>
          <h3>No patients yet</h3>
          <p>Add your first patient using the form above.</p>
        </div>
      </div>
    );
  }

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

  const handleDelete = async () => {
    if (!deleteConfirm.patient) return;

    setDeleting(true);
    try {
      const response = await fetch(`/api/patients/${deleteConfirm.patient.id}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        throw new Error('Failed to delete patient');
      }

      onUpdate();
      setDeleteConfirm({ open: false, patient: null });
    } catch (error) {
      console.error('Error deleting patient:', error);
      alert('Failed to delete patient');
    } finally {
      setDeleting(false);
    }
  };

  const handleEdit = async (updates: { name?: string; dateOfBirth?: string }) => {
    if (!editModal.patient) return;

    const response = await fetch(`/api/patients/${editModal.patient.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updates),
    });

    if (!response.ok) {
      throw new Error('Failed to update patient');
    }

    onUpdate();
    setEditModal({ open: false, patient: null });
  };

  return (
    <>
      <div className={styles.container}>
        <h2 className={styles.heading}>Patients ({patients.length})</h2>
        <div className={styles.grid}>
          {patients.map((patient, index) => (
            <div
              key={patient.id}
              className={styles.patientCard}
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <Link href={`/patients/${patient.id}/notes`} className={styles.cardLink}>
                <div className={styles.patientHeader}>
                  <h3 className={styles.patientName}>{patient.name}</h3>
                  <span className={styles.patientAge}>{calculateAge(patient.date_of_birth)} yrs</span>
                </div>
                <div className={styles.patientDetails}>
                  <div className={styles.detailRow}>
                    <span className={styles.detailLabel}>ID:</span>
                    <span className={styles.detailValue}>{patient.id}</span>
                  </div>
                  <div className={styles.detailRow}>
                    <span className={styles.detailLabel}>DOB:</span>
                    <span className={styles.detailValue}>{formatDate(patient.date_of_birth)}</span>
                  </div>
                </div>
                <div className={styles.viewNotes}>View Notes →</div>
              </Link>

              <div className={styles.actions}>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setEditModal({ open: true, patient });
                  }}
                  className={styles.editButton}
                  title="Edit patient"
                >
                  ✏️ Edit
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setDeleteConfirm({ open: true, patient });
                  }}
                  className={styles.deleteButton}
                  title="Delete patient"
                >
                  🗑️ Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <ConfirmDialog
        isOpen={deleteConfirm.open}
        title="Delete Patient"
        message={`Are you sure you want to delete ${deleteConfirm.patient?.name}? This will also delete all their notes.`}
        confirmText={deleting ? 'Deleting...' : 'Delete'}
        onConfirm={handleDelete}
        onCancel={() => setDeleteConfirm({ open: false, patient: null })}
        dangerous
      />

      {editModal.patient && (
        <PatientEditModal
          patient={editModal.patient}
          isOpen={editModal.open}
          onClose={() => setEditModal({ open: false, patient: null })}
          onSave={handleEdit}
        />
      )}
    </>
  );
}
