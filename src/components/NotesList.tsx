'use client';

import { useState } from 'react';
import ConfirmDialog from './ConfirmDialog';
import styles from './NotesList.module.css';

interface Note {
  id: string;
  patient_id: string;
  content: string;
  created_at: string;
  updated_at: string;
}

interface NotesListProps {
  notes: Note[];
  loading: boolean;
  onUpdate: () => void;
}

export default function NotesList({ notes, loading, onUpdate }: NotesListProps) {
  const [editingNoteId, setEditingNoteId] = useState<string | null>(null);
  const [editContent, setEditContent] = useState('');
  const [deleteConfirm, setDeleteConfirm] = useState<{ open: boolean; note: Note | null }>({
    open: false,
    note: null,
  });
  const [deleting, setDeleting] = useState(false);
  const [updating, setUpdating] = useState(false);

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

  const handleEdit = (note: Note) => {
    setEditingNoteId(note.id);
    setEditContent(note.content);
  };

  const handleCancelEdit = () => {
    setEditingNoteId(null);
    setEditContent('');
  };

  const handleSaveEdit = async (note: Note) => {
    setUpdating(true);
    try {
      const response = await fetch(`/api/notes/${note.patient_id}?id=${note.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content: editContent }),
      });

      if (!response.ok) {
        throw new Error('Failed to update note');
      }

      setEditingNoteId(null);
      setEditContent('');
      onUpdate();
    } catch (error) {
      console.error('Error updating note:', error);
      alert('Failed to update note');
    } finally {
      setUpdating(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteConfirm.note) return;

    setDeleting(true);
    try {
      const response = await fetch(`/api/notes/${deleteConfirm.note.patient_id}?id=${deleteConfirm.note.id}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        throw new Error('Failed to delete note');
      }

      setDeleteConfirm({ open: false, note: null });
      onUpdate();
    } catch (error) {
      console.error('Error deleting note:', error);
      alert('Failed to delete note');
    } finally {
      setDeleting(false);
    }
  };

  return (
    <>
      <div className={styles.container}>
        <h2 className={styles.heading}>Patient Notes ({notes.length})</h2>
        <div className={styles.list}>
          {notes.map((note, index) => (
            <div
              key={note.id}
              className={styles.noteCard}
              style={{ animationDelay: `${index * 50}ms` }}
            >
              {editingNoteId === note.id ? (
                <div className={styles.editContainer}>
                  <textarea
                    value={editContent}
                    onChange={(e) => setEditContent(e.target.value)}
                    className={styles.editTextarea}
                    disabled={updating}
                    maxLength={5000}
                  />
                  <div className={styles.editActions}>
                    <button
                      onClick={handleCancelEdit}
                      className={styles.cancelButton}
                      disabled={updating}
                    >
                      Cancel
                    </button>
                    <button
                      onClick={() => handleSaveEdit(note)}
                      className={styles.saveButton}
                      disabled={updating || !editContent.trim()}
                    >
                      {updating ? 'Saving...' : 'Save'}
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <div className={styles.noteContent}>{note.content}</div>
                  <div className={styles.noteFooter}>
                    <div className={styles.timestamp}>{formatDateTime(note.created_at)}</div>
                    <div className={styles.actions}>
                      <button
                        onClick={() => handleEdit(note)}
                        className={styles.editButton}
                        title="Edit note"
                      >
                        ✏️
                      </button>
                      <button
                        onClick={() => setDeleteConfirm({ open: true, note })}
                        className={styles.deleteButton}
                        title="Delete note"
                      >
                        🗑️
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      </div>

      <ConfirmDialog
        isOpen={deleteConfirm.open}
        title="Delete Note"
        message="Are you sure you want to delete this note? This action cannot be undone."
        confirmText={deleting ? 'Deleting...' : 'Delete'}
        onConfirm={handleDelete}
        onCancel={() => setDeleteConfirm({ open: false, note: null })}
        dangerous
      />
    </>
  );
}
