import fs from 'fs';
import path from 'path';

const dataFilePath = path.join(process.cwd(), 'src', 'data', 'portfolio.json');

export interface Social {
  name: string;
  url: string;
  icon: string;
}

export interface Experience {
  id: string;
  period: string;
  role: string;
  company: string;
  companyUrl: string;
  bullets: string[];
  tech: string[];
}

export interface Project {
  id: string;
  featured: boolean;
  title: string;
  description: string;
  tech: string[];
  url: string;
  github: string;
  image: string;
}

export interface ContactInfo {
  overline: string;
  heading: string;
  description: string;
  cta: string;
}

export interface PortfolioData {
  name: string;
  brand: string;
  title: string;
  tagline: string;
  greeting: string;
  description: string;
  email: string;
  location: string;
  available: boolean;
  resumeUrl: string;
  avatar: string;
  contact: ContactInfo;
  social: Social[];
  skills: string[];
  about: string;
  experience: Experience[];
  projects: Project[];
}

export function getPortfolioData(): PortfolioData {
  const fileContents = fs.readFileSync(dataFilePath, 'utf8');
  return JSON.parse(fileContents) as PortfolioData;
}

export function savePortfolioData(data: PortfolioData): void {
  fs.writeFileSync(dataFilePath, JSON.stringify(data, null, 2), 'utf8');
}
