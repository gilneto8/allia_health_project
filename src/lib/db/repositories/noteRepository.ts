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
}

// Export a singleton instance
export const noteRepository = new NoteRepository();
