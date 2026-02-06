import { createNoteSchema } from '../noteSchemas';

describe('Note Validation', () => {
  describe('createNoteSchema', () => {
    test('should validate correct note input', () => {
      const validInput = {
        patientId: 'patient123',
        content: 'Patient shows improvement in symptoms',
      };

      const result = createNoteSchema.safeParse(validInput);
      expect(result.success).toBe(true);
      if (result.success) {
        expect(result.data.patientId).toBe('patient123');
        expect(result.data.content).toBe('Patient shows improvement in symptoms');
      }
    });

    test('should reject empty patient ID', () => {
      const invalidInput = {
        patientId: '',
        content: 'Some note content',
      };

      const result = createNoteSchema.safeParse(invalidInput);
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.issues[0].message).toBe('Patient ID is required');
      }
    });

    test('should reject invalid patient ID characters', () => {
      const invalidInput = {
        patientId: 'patient@123!',
        content: 'Some note content',
      };

      const result = createNoteSchema.safeParse(invalidInput);
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.issues[0].message).toBe('Patient ID must be alphanumeric');
      }
    });

    test('should reject empty note content', () => {
      const invalidInput = {
        patientId: 'patient123',
        content: '',
      };

      const result = createNoteSchema.safeParse(invalidInput);
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.issues[0].message).toBe('Note content is required');
      }
    });
  });
});
