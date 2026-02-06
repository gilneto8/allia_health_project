import { z } from 'zod';

/**
 * Schema for creating a new note
 */
export const createNoteSchema = z.object({
  patientId: z
    .string()
    .min(1, 'Patient ID is required')
    .max(255, 'Patient ID is too long')
    .regex(/^[a-zA-Z0-9_-]+$/, 'Patient ID must be alphanumeric'),
  content: z
    .string()
    .min(1, 'Note content is required')
    .max(5000, 'Note content is too long (max 5000 characters)'),
});

export type CreateNoteInput = z.infer<typeof createNoteSchema>;
