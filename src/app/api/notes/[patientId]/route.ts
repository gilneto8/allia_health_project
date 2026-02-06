import { NextRequest } from 'next/server';
import { ZodError } from 'zod';
import { z } from 'zod';
import { NoteService } from '@/lib/services/noteService';
import { noteRepository } from '@/lib/db/repositories/noteRepository';
import {
  successResponse,
  errorResponse,
  validationErrorResponse,
} from '@/lib/utils/apiResponse';

const noteService = new NoteService(noteRepository);

const updateNoteSchema = z.object({
  content: z
    .string()
    .min(1, 'Note content is required')
    .max(5000, 'Note content is too long (max 5000 characters)'),
});

/**
 * GET /api/notes/:patientId
 * Get all notes for a patient
 */
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ patientId: string }> }
) {
  try {
    const { patientId } = await params;

    const url = new URL(request.url);
    const noteId = url.searchParams.get('id');

    if (noteId) {
      return errorResponse('Use PUT or DELETE for note operations', 405);
    }

    const notes = await noteService.getPatientNotes(patientId);

    return successResponse(notes, 200);
  } catch (error) {
    console.error('Error in GET /api/notes/:patientId:', error);
    return errorResponse('Internal server error', 500);
  }
}

/**
 * PUT /api/notes/:patientId?id=<noteId>
 * Update a note's content
 */
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ patientId: string }> }
) {
  try {
    const url = new URL(request.url);
    const noteId = url.searchParams.get('id');

    if (!noteId) {
      return errorResponse('Note ID is required', 400);
    }

    const body = await request.json();

    const { content } = updateNoteSchema.parse(body);

    const note = await noteService.updateNote(noteId, content);

    return successResponse(note, 200);
  } catch (error) {
    if (error instanceof ZodError) {
      return validationErrorResponse(error.errors);
    }

    if (error instanceof Error && error.message.includes('not found')) {
      return errorResponse('Note not found', 404);
    }

    console.error('Error in PUT /api/notes/:patientId:', error);
    return errorResponse('Internal server error', 500);
  }
}

/**
 * DELETE /api/notes/:patientId?id=<noteId>
 * Delete a note
 */
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ patientId: string }> }
) {
  try {
    const url = new URL(request.url);
    const noteId = url.searchParams.get('id');

    if (!noteId) {
      return errorResponse('Note ID is required', 400);
    }

    await noteService.deleteNote(noteId);

    return successResponse({ message: 'Note deleted successfully' }, 200);
  } catch (error) {
    if (error instanceof Error && error.message.includes('not found')) {
      return errorResponse('Note not found', 404);
    }

    console.error('Error in DELETE /api/notes/:patientId:', error);
    return errorResponse('Internal server error', 500);
  }
}
