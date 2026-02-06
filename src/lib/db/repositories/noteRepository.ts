import { query } from '../connection';
import { Note } from '../../domain/note';

/**
 * Repository for Note data access
 */
export class NoteRepository {
  /**
   * Create a new note in the database
   */
  async createNote(patientId: string, content: string): Promise<Note> {
    const result = await query<Note>(
      `INSERT INTO notes (patient_id, content)
       VALUES ($1, $2)
       RETURNING id, patient_id, content, created_at`,
      [patientId, content]
    );

    if (result.rows.length === 0) {
      throw new Error('Failed to create note');
    }

    return result.rows[0];
  }

  /**
   * Get all notes for a specific patient, ordered by creation date (newest first)
   */
  async getNotesByPatientId(patientId: string): Promise<Note[]> {
    const result = await query<Note>(
      `SELECT id, patient_id, content, created_at
       FROM notes
       WHERE patient_id = $1
       ORDER BY created_at DESC`,
      [patientId]
    );

    return result.rows;
  }

  /**
   * Get a single note by ID
   */
  async getNoteById(id: string): Promise<Note | null> {
    const result = await query<Note>(
      `SELECT id, patient_id, content, created_at
       FROM notes
       WHERE id = $1`,
      [id]
    );

    return result.rows[0] || null;
  }

  /**
   * Update a note's content
   */
  async updateNote(id: string, content: string): Promise<Note> {
    const result = await query<Note>(
      `UPDATE notes
       SET content = $1
       WHERE id = $2
       RETURNING id, patient_id, content, created_at`,
      [content, id]
    );

    if (result.rows.length === 0) {
      throw new Error('Note not found');
    }

    return result.rows[0];
  }

  /**
   * Delete a note
   */
  async deleteNote(id: string): Promise<void> {
    const result = await query(
      `DELETE FROM notes WHERE id = $1`,
      [id]
    );

    if (result.rowCount === 0) {
      throw new Error('Note not found');
    }
  }
}

// Export a singleton instance
export const noteRepository = new NoteRepository();
