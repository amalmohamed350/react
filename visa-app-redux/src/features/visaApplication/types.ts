export interface Applicant {
  firstName: string;
  lastName: string;
  email: string;
  passportNumber: string;
}

export interface VisaState {
  applicant: Applicant;
  visaType: string;
  documents: string[];
  submitted: boolean;
}
