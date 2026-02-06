export interface Patient {
  id: string;
  name: string;
  date_of_birth: string; // ISO date string
  created_at: Date;
}

export interface CreatePatientInput {
  name: string;
  dateOfBirth: string;
}

export interface UpdatePatientInput {
  name?: string;
  dateOfBirth?: string;
}
