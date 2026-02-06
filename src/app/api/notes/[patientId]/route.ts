import { NextRequest } from 'next/server';
import { NoteService } from '@/lib/services/noteService';
import { noteRepository } from '@/lib/db/repositories/noteRepository';
import {
  successResponse,
  errorResponse,
} from '@/lib/utils/apiResponse';

const noteService = new NoteService(noteRepository);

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
    const notes = await noteService.getPatientNotes(patientId);

    return successResponse(notes, 200);
  } catch (error) {
    console.error('Error in GET /api/notes/:patientId:', error);
    return errorResponse('Internal server error', 500);
  }
}
