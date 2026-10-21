/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

export interface Stratum {
  id: string;
  number: string;
  name: string;
  subtitle: string;
  phaseCategory: string;
  formula: string;
  description: string;
  detailedPhilosophy: string;
  recursiveDynamics: string[];
  observerCoupling: string;
  image: string;
  color: string;
}

export interface RecursionGate {
  id: number;
  number: string;
  title: string;
  subtitle: string;
  operator: string;
  description: string;
  mechanism: string;
  axiom: string;
}

export interface ThoughtExperiment {
  id: string;
  title: string;
  domain: string;
  classicalParadox: string;
  proResolution: string;
  recursionFormula: string;
  implication: string;
}

export interface TicketTier {
  id: string;
  name: string;
  designation: string;
  price: string;
  color: 'white' | 'teal' | 'periwinkle';
  accent: string;
  features: string[];
  cta: string;
  badge?: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
}

export interface PROZoneIntuition {
  title: string;
  explanation: string;
}

export interface PROZone {
  id: number;
  zoneNumber: string;
  title: string;
  category: 'Foundational' | 'Dynamics & Matter' | 'Emergence & Observation';
  technicalDefinition: string;
  intuitions: PROZoneIntuition[];
  formulaTag: string;
}

export enum Section {
  HERO = 'hero',
  SIMULATOR = 'simulator',
  ZONES = 'zones',
  CONTINUUM = 'continuum',
  CYCLE = 'cycle',
  PARADOXES = 'paradoxes',
  ACCESS = 'access',
}
