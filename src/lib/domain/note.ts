export interface Note {
  id: string;
  patient_id: string;
  content: string;
  created_at: Date;
}

export interface CreateNoteInput {
  patientId: string;
  content: string;
}
