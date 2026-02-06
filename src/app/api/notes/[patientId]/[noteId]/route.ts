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

// Initialize service with repository
const noteService = new NoteService(noteRepository);

// Validation schema for updating a note
const updateNoteSchema = z.object({
  content: z
    .string()
    .min(1, 'Note content is required')
    .max(5000, 'Note content is too long (max 5000 characters)'),
});

/**
 * PUT /api/notes/:noteId
 * Update a note's content
 */
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ noteId: string }> }
) {
  try {
    const { noteId } = await params;

    // Parse request body
    const body = await request.json();

    // Validate input
    const { content } = updateNoteSchema.parse(body);

    // Update note
    const note = await noteService.updateNote(noteId, content);

    return successResponse(note, 200);
  } catch (error) {
    if (error instanceof ZodError) {
      return validationErrorResponse(error.errors);
    }

    if (error instanceof Error && error.message.includes('not found')) {
      return errorResponse('Note not found', 404);
    }

    console.error('Error in PUT /api/notes/:noteId:', error);
    return errorResponse('Internal server error', 500);
  }
}

/**
 * DELETE /api/notes/:noteId
 * Delete a note
 */
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ noteId: string }> }
) {
  try {
    const { noteId } = await params;

    // Delete note
    await noteService.deleteNote(noteId);

    return successResponse({ message: 'Note deleted successfully' }, 200);
  } catch (error) {
    if (error instanceof Error && error.message.includes('not found')) {
      return errorResponse('Note not found', 404);
    }

    console.error('Error in DELETE /api/notes/:noteId:', error);
    return errorResponse('Internal server error', 500);
  }
}
