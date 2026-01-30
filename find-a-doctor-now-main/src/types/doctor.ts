export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  rating: number;
  reviews: number;
  experience: number;
  location: string;
  hospital: string;
  image: string;
  about: string;
  education: string[];
  languages: string[];
  availability: string[];
  consultationFee: number;
}

export const specialties = [
  "All Specialties",
  "Cardiologist",
  "Dermatologist",
  "Pediatrician",
  "Orthopedic",
  "Neurologist",
  "Psychiatrist",
  "General Physician",
  "Gynecologist",
  "ENT Specialist",
];
