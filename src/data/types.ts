export interface Experience {
  company: string;
  position: string;
  startDate: string;
  endDate: string | null;
  description: string;
  highlights: string[];
}

export interface Education {
  institution: string;
  degree: string;
  field: string;
  startDate: string;
  endDate: string;
}

export interface Skills {
  languages: string[];
  frameworks: string[];
  tools: string[];
}

export interface Language {
  name: string;
  level: string;
}

export interface Links {
  github?: string;
  linkedin?: string;
  website?: string;
}

export interface Resume {
  name: string;
  title: string;
  summary: string;
  experience: Experience[];
  education: Education[];
  skills: Skills;
  languages: Language[];
  links: Links;
}

export interface SensitiveData {
  email: string;
  phone: string;
  address: {
    street: string;
    city: string;
    postalCode: string;
    country: string;
  };
}
