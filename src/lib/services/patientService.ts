import { Patient, UpdatePatientInput } from '../domain/patient';
import { PatientRepository } from '../db/repositories/patientRepository';
import { CreatePatientInput } from '../validation/patientSchemas';

/**
 * Business logic layer for patient operations
 */
export class PatientService {
  constructor(private patientRepository: PatientRepository) { }

  /**
   * Create a new patient (ID auto-generated)
   */
  async createPatient(input: CreatePatientInput): Promise<Patient> {
    try {
      const patient = await this.patientRepository.createPatient(
        input.name,
        input.dateOfBirth
      );
      return patient;
    } catch (error) {
      console.error('Error creating patient:', error);
      throw error;
    }
  }

  /**
   * Get all patients
   */
  async getAllPatients(): Promise<Patient[]> {
    try {
      const patients = await this.patientRepository.getAllPatients();
      return patients;
    } catch (error) {
      console.error('Error fetching patients:', error);
      throw new Error('Failed to fetch patients');
    }
  }

  /**
   * Get a single patient by ID
   */
  async getPatient(patientId: string): Promise<Patient | null> {
    try {
      const patient = await this.patientRepository.getPatientById(patientId);
      return patient;
    } catch (error) {
      console.error('Error fetching patient:', error);
      throw new Error('Failed to fetch patient');
    }
  }

  /**
   * Update a patient
   */
  async updatePatient(patientId: string, updates: UpdatePatientInput): Promise<Patient> {
    try {
      const patient = await this.patientRepository.updatePatient(patientId, {
        name: updates.name,
        dateOfBirth: updates.dateOfBirth,
      });
      return patient;
    } catch (error) {
      console.error('Error updating patient:', error);
      throw error;
    }
  }

  /**
   * Delete a patient
   */
  async deletePatient(patientId: string): Promise<void> {
    try {
      await this.patientRepository.deletePatient(patientId);
    } catch (error) {
      console.error('Error deleting patient:', error);
      throw error;
    }
  }
}
