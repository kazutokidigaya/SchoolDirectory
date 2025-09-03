
export interface School {
  id: number;
  name: string;
  address: string;
  city: string;
  state: string;
  contact: string;
  image: string; // Base64 encoded string
  email_id: string;
}

export type NewSchool = Omit<School, 'id'>;
