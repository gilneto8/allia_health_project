import { query } from '../connection';
import { Patient } from '../../domain/patient';

/**
 * Repository for Patient data access
 */
export class PatientRepository {
  /**
   * Create a new patient in the database (ID auto-generated)
   */
  async createPatient(name: string, dateOfBirth: string): Promise<Patient> {
    const result = await query<Patient>(
      `INSERT INTO patients (name, date_of_birth)
       VALUES ($1, $2)
       RETURNING id, name, date_of_birth, created_at`,
      [name, dateOfBirth]
    );

    if (result.rows.length === 0) {
      throw new Error('Failed to create patient');
    }

    return result.rows[0];
  }

  /**
   * Get all patients ordered by name
   */
  async getAllPatients(): Promise<Patient[]> {
    const result = await query<Patient>(
      `SELECT id, name, date_of_birth, created_at
       FROM patients
       ORDER BY name ASC`
    );

    return result.rows;
  }

  /**
   * Get a single patient by ID
   */
  async getPatientById(id: string): Promise<Patient | null> {
    const result = await query<Patient>(
      `SELECT id, name, date_of_birth, created_at
       FROM patients
       WHERE id = $1`,
      [id]
    );

    return result.rows[0] || null;
  }

  /**
   * Update a patient's information
   */
  async updatePatient(id: string, updates: { name?: string; dateOfBirth?: string }): Promise<Patient> {
    const fields: string[] = [];
    const values: any[] = [];
    let paramCount = 1;

    if (updates.name !== undefined) {
      fields.push(`name = $${paramCount}`);
      values.push(updates.name);
      paramCount++;
    }

    if (updates.dateOfBirth !== undefined) {
      fields.push(`date_of_birth = $${paramCount}`);
      values.push(updates.dateOfBirth);
      paramCount++;
    }

    if (fields.length === 0) {
      throw new Error('No fields to update');
    }

    values.push(id);

    const result = await query<Patient>(
      `UPDATE patients
       SET ${fields.join(', ')}
       WHERE id = $${paramCount}
       RETURNING id, name, date_of_birth, created_at`,
      values
    );

    if (result.rows.length === 0) {
      throw new Error('Patient not found');
    }

    return result.rows[0];
  }

  /**
   * Delete a patient (cascade will delete notes)
   */
  async deletePatient(id: string): Promise<void> {
    const result = await query(
      `DELETE FROM patients WHERE id = $1`,
      [id]
    );

    if (result.rowCount === 0) {
      throw new Error('Patient not found');
    }
  }

  /**
   * Check if a patient exists
   */
  async patientExists(id: string): Promise<boolean> {
    const result = await query<{ exists: boolean }>(
      `SELECT EXISTS(SELECT 1 FROM patients WHERE id = $1) as exists`,
      [id]
    );

    return result.rows[0]?.exists || false;
  }
}

// Export a singleton instance
export const patientRepository = new PatientRepository();
