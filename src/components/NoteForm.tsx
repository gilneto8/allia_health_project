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

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to create note');
      }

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
      <h2 className={styles.heading}>Create Note</h2>

      <div className={styles.formGroup}>
        <label htmlFor="content" className={styles.label}>
          Note Content
        </label>
        <textarea
          id="content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className={styles.textarea}
          placeholder="Enter patient note details..."
          disabled={loading}
          rows={5}
          maxLength={5000}
        />
        <div className={styles.charCount}>
          {content.length} / 5000 characters
        </div>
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
