export interface FamilyMember {
  id: string;
  name: string;
  gender: "male" | "female";
  birthDate: string;
  deathDate?: string;
  generation: number;
  fatherId?: string;
  motherId?: string;
  spouseId?: string;
  birthPlace?: string;
  occupation?: string;
  description?: string;
  avatar?: string;
  isAlive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Generation {
  number: number;
  name?: string;
  members: FamilyMember[];
}

export interface Statistics {
  totalMembers: number;
  maleCount: number;
  femaleCount: number;
  aliveCount: number;
  deceasedCount: number;
  totalGenerations: number;
  averageAge: number;
  ageDistribution: {
    range: string;
    count: number;
  }[];
  genderDistribution: {
    gender: string;
    count: number;
    percentage: number;
  }[];
  generationCount: {
    generation: number;
    count: number;
  }[];
}

export interface FilterParams {
  name?: string;
  gender?: string;
  generation?: number;
  isAlive?: boolean;
}
