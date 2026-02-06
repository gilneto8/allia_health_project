import { NoteService } from '../noteService';
import { NoteRepository } from '../../db/repositories/noteRepository';
import { Note } from '../../domain/note';

// Mock the repository
jest.mock('../../db/repositories/noteRepository');

describe('NoteService', () => {
  let noteService: NoteService;
  let mockRepository: jest.Mocked<NoteRepository>;

  beforeEach(() => {
    // Clear all mocks before each test
    jest.clearAllMocks();

    // Create mock repository instance
    mockRepository = {
      createNote: jest.fn(),
      getNotesByPatientId: jest.fn(),
    } as any;

    noteService = new NoteService(mockRepository);
  });

  describe('createNote', () => {
    test('should create a note successfully', async () => {
      const mockNote: Note = {
        id: '123e4567-e89b-12d3-a456-426614174000',
        patient_id: 'patient123',
        content: 'Test note content',
        created_at: new Date(),
      };

      mockRepository.createNote.mockResolvedValue(mockNote);

      const input = {
        patientId: 'patient123',
        content: 'Test note content',
      };

      const result = await noteService.createNote(input);

      expect(mockRepository.createNote).toHaveBeenCalledWith('patient123', 'Test note content');
      expect(result).toEqual(mockNote);
    });

    test('should throw error when repository fails', async () => {
      mockRepository.createNote.mockRejectedValue(new Error('Database error'));

      const input = {
        patientId: 'patient123',
        content: 'Test note content',
      };

      await expect(noteService.createNote(input)).rejects.toThrow('Failed to create note');
    });
  });

  describe('getPatientNotes', () => {
    test('should retrieve patient notes successfully', async () => {
      const mockNotes: Note[] = [
        {
          id: '123e4567-e89b-12d3-a456-426614174000',
          patient_id: 'patient123',
          content: 'First note',
          created_at: new Date('2024-01-01'),
        },
        {
          id: '223e4567-e89b-12d3-a456-426614174001',
          patient_id: 'patient123',
          content: 'Second note',
          created_at: new Date('2024-01-02'),
        },
      ];

      mockRepository.getNotesByPatientId.mockResolvedValue(mockNotes);

      const result = await noteService.getPatientNotes('patient123');

      expect(mockRepository.getNotesByPatientId).toHaveBeenCalledWith('patient123');
      expect(result).toEqual(mockNotes);
      expect(result).toHaveLength(2);
    });

    test('should throw error when fetching notes fails', async () => {
      mockRepository.getNotesByPatientId.mockRejectedValue(new Error('Database error'));

      await expect(noteService.getPatientNotes('patient123')).rejects.toThrow('Failed to fetch notes');
    });
  });
});
