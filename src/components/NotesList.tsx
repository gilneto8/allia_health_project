'use client';

import styles from './NotesList.module.css';

interface Note {
  id: string;
  patient_id: string;
  content: string;
  created_at: string;
}

interface NotesListProps {
  notes: Note[];
  loading: boolean;
}

export default function NotesList({ notes, loading }: NotesListProps) {
  if (loading) {
    return (
      <div className={styles.container}>
        <div className={styles.loading}>Loading notes...</div>
      </div>
    );
  }

  if (notes.length === 0) {
    return (
      <div className={styles.container}>
        <div className={styles.empty}>
          <h3>No notes yet</h3>
          <p>Add the first note for this patient using the form above.</p>
        </div>
      </div>
    );
  }

  const formatDateTime = (dateString: string) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('en-US', {
      dateStyle: 'medium',
      timeStyle: 'short',
    }).format(date);
  };

  return (
    <div className={styles.container}>
      <h2 className={styles.heading}>Patient Notes ({notes.length})</h2>
      <div className={styles.list}>
        {notes.map((note, index) => (
          <div
            key={note.id}
            className={styles.noteCard}
            style={{ animationDelay: `${index * 50}ms` }}
          >
            <div className={styles.noteContent}>{note.content}</div>
            <div className={styles.timestamp}>{formatDateTime(note.created_at)}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
