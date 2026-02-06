import { z } from 'zod';

/**
 * Schema for creating a new note
 */
export const createNoteSchema = z.object({
  content: z
    .string()
    .min(1, 'Note content is required')
    .max(5000, 'Note content is too long (max 5000 characters)'),
});

export type CreateNoteInput = z.infer<typeof createNoteSchema>;
