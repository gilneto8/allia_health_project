import { NextRequest } from 'next/server';
import { ZodError } from 'zod';
import { createPatientSchema, updatePatientSchema } from '@/lib/validation/patientSchemas';
import { PatientService } from '@/lib/services/patientService';
import { patientRepository } from '@/lib/db/repositories/patientRepository';
import {
  successResponse,
  errorResponse,
  validationErrorResponse,
} from '@/lib/utils/apiResponse';

const patientService = new PatientService(patientRepository);

/**
 * GET /api/patients/:patientId
 * Retrieve a specific patient's details
 */
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ patientId: string }> }
) {
  try {
    const { patientId } = await params;

    const patient = await patientService.getPatient(patientId);

    if (!patient) {
      return errorResponse('Patient not found', 404);
    }

    return successResponse(patient, 200);
  } catch (error) {
    console.error('Error in GET /api/patients/:patientId:', error);
    return errorResponse('Internal server error', 500);
  }
}

/**
 * PUT /api/patients/:patientId
 * Update a patient's information
 */
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ patientId: string }> }
) {
  try {
    const { patientId } = await params;

    const body = await request.json();

    const validatedData = updatePatientSchema.parse(body);

    const patient = await patientService.updatePatient(patientId, validatedData);

    return successResponse(patient, 200);
  } catch (error) {
    if (error instanceof ZodError) {
      return validationErrorResponse(error.errors);
    }

    if (error instanceof Error && error.message.includes('not found')) {
      return errorResponse('Patient not found', 404);
    }

    console.error('Error in PUT /api/patients/:patientId:', error);
    return errorResponse('Internal server error', 500);
  }
}

/**
 * DELETE /api/patients/:patientId
 * Delete a patient (cascade deletes notes)
 */
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ patientId: string }> }
) {
  try {
    const { patientId } = await params;

    await patientService.deletePatient(patientId);

    return successResponse({ message: 'Patient deleted successfully' }, 200);
  } catch (error) {
    if (error instanceof Error && error.message.includes('not found')) {
      return errorResponse('Patient not found', 404);
    }

    console.error('Error in DELETE /api/patients/:patientId:', error);
    return errorResponse('Internal server error', 500);
  }
}
