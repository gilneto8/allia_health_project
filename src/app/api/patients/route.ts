import { NextRequest } from 'next/server';
import { ZodError } from 'zod';
import { createPatientSchema } from '@/lib/validation/patientSchemas';
import { PatientService } from '@/lib/services/patientService';
import { patientRepository } from '@/lib/db/repositories/patientRepository';
import {
  successResponse,
  errorResponse,
  validationErrorResponse,
} from '@/lib/utils/apiResponse';

const patientService = new PatientService(patientRepository);

/**
 * POST /api/patients
 * Create a new patient
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const validatedData = createPatientSchema.parse(body);

    const patient = await patientService.createPatient(validatedData);

    return successResponse(patient, 201);
  } catch (error) {
    if (error instanceof ZodError) {
      return validationErrorResponse(error.errors);
    }

    if (error instanceof Error && error.message.includes('already exists')) {
      return errorResponse(error.message, 409);
    }

    console.error('Error in POST /api/patients:', error);
    return errorResponse('Internal server error', 500);
  }
}

/**
 * GET /api/patients
 * Retrieve all patients
 */
export async function GET() {
  try {
    const patients = await patientService.getAllPatients();
    return successResponse(patients, 200);
  } catch (error) {
    console.error('Error in GET /api/patients:', error);
    return errorResponse('Internal server error', 500);
  }
}
