export type EducationLevel =
  | 'bac'
  | 'licence'
  | 'master'
  | 'ingenieur'
  | 'doctorat';

export interface Candidate {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  city: string;
  position: string;
  experience: number;
  education: EducationLevel;
  skills: string[];
  bio: string;
  createdAt: string;
}
