import { Note } from '../domain/note';
import { NoteRepository } from '../db/repositories/noteRepository';
import { CreateNoteInput } from '../domain/note';

/**
 * Business logic layer for note operations
 */
export class NoteService {
  constructor(private noteRepository: NoteRepository) { }

  /**
   * Create a new note for a patient
   */
  async createNote(input: CreateNoteInput): Promise<Note> {
    try {
      const note = await this.noteRepository.createNote(
        input.patientId,
        input.content
      );
      return note;
    } catch (error) {
      console.error('Error creating note:', error);
      throw new Error('Failed to create note');
    }
  }

  /**
   * Get all notes for a specific patient
   */
  async getPatientNotes(patientId: string): Promise<Note[]> {
    try {
      const notes = await this.noteRepository.getNotesByPatientId(patientId);
      return notes;
    } catch (error) {
      console.error('Error fetching notes:', error);
      throw new Error('Failed to fetch notes');
    }
  }

  /**
   * Update a note's content
   */
  async updateNote(noteId: string, content: string): Promise<Note> {
    try {
      const note = await this.noteRepository.updateNote(noteId, content);
      return note;
    } catch (error) {
      console.error('Error updating note:', error);
      throw error;
    }
  }

  /**
   * Delete a note
   */
  async deleteNote(noteId: string): Promise<void> {
    try {
      await this.noteRepository.deleteNote(noteId);
    } catch (error) {
      console.error('Error deleting note:', error);
      throw error;
    }
  }
}
