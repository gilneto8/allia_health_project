'use client';

import { useState } from 'react';
import styles from './NoteForm.module.css';

interface NoteFormProps {
  patientId: string;
  onNoteCreated: () => void;
}

export default function NoteForm({ patientId, onNoteCreated }: NoteFormProps) {
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!content.trim()) {
      setError('Note content is required');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/notes', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          patientId,
          content: content.trim(),
        }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || 'Failed to create note');
      }

      // Success - clear form and notify parent
      setContent('');
      onNoteCreated();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className={styles.form}>
      <h2 className={styles.heading}>Add New Note</h2>

      <div className={styles.formGroup}>
        <label htmlFor="content" className={styles.label}>
          Note Content
        </label>
        <textarea
          id="content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className={styles.textarea}
          rows={6}
          placeholder="Enter patient note details..."
          disabled={loading}
          maxLength={5000}
        />
        <span className={styles.charCount}>
          {content.length} / 5000 characters
        </span>
      </div>

      {error && <div className={styles.error}>{error}</div>}

      <button
        type="submit"
        className={styles.submitButton}
        disabled={loading || !content.trim()}
      >
        {loading ? 'Creating...' : 'Create Note'}
      </button>
    </form>
  );
}
