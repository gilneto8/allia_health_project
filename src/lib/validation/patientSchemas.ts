import { z } from 'zod';

/**
 * Schema for creating a new patient (no ID required - auto-generated)
 */
export const createPatientSchema = z.object({
  name: z
    .string()
    .min(1, 'Patient name is required')
    .max(255, 'Patient name is too long'),
  dateOfBirth: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, 'Date of birth must be in YYYY-MM-DD format')
    .refine((date) => {
      const parsed = new Date(date);
      return !isNaN(parsed.getTime()) && parsed < new Date();
    }, 'Date of birth must be a valid past date'),
});

/**
 * Schema for updating a patient (all fields optional)
 */
export const updatePatientSchema = z.object({
  name: z
    .string()
    .min(1, 'Patient name is required')
    .max(255, 'Patient name is too long')
    .optional(),
  dateOfBirth: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, 'Date of birth must be in YYYY-MM-DD format')
    .refine((date) => {
      const parsed = new Date(date);
      return !isNaN(parsed.getTime()) && parsed < new Date();
    }, 'Date of birth must be a valid past date')
    .optional(),
});

export type CreatePatientInput = z.infer<typeof createPatientSchema>;
export type UpdatePatientInput = z.infer<typeof updatePatientSchema>;
