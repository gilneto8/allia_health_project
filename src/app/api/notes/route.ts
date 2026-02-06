import { NextRequest } from 'next/server';
import { ZodError } from 'zod';
import { createNoteSchema } from '@/lib/validation/noteSchemas';
import { NoteService } from '@/lib/services/noteService';
import { noteRepository } from '@/lib/db/repositories/noteRepository';
import {
  successResponse,
  errorResponse,
  validationErrorResponse,
} from '@/lib/utils/apiResponse';

const noteService = new NoteService(noteRepository);

/**
 * POST /api/notes
 * Create a new note for a patient
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const validatedData = createNoteSchema.parse(body);

    const note = await noteService.createNote(validatedData);

    return successResponse(note, 201);
  } catch (error) {
    if (error instanceof ZodError) {
      return validationErrorResponse(error.errors);
    }

    console.error('Error in POST /api/notes:', error);
    return errorResponse('Internal server error', 500);
  }
}
