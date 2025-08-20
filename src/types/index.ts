export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  birthDate: string;
  gender: 'Homem' | 'Mulher';
  height: number;
  weight: number;
  password: string;
  goals: string[];
  targetDistance: '5km' | '10km' | '21km' | '42km';
  availableDays: string[];
  xrunPoints: number;
  photo?: string;
  stravaConnected: boolean;
}

export interface AnamneseData {
  name: string;
  birthDate: string;
  gender: 'Homem' | 'Mulher';
  height: number;
  weight: number;
  email: string;
  phone: string;
  lastCheckup: string;
  healthProblems: string;
  medications: string;
  injuries: string;
  sleepHours: string;
  stressLevel: number;
  symptoms: string[];
  goals: string[];
  targetDistance: string;
  availableDays: string[];
  password: string;
  difficulties: string;
}

export interface Workout {
  id: string;
  week: number;
  day: string;
  date: string;
  type: 'intervalado' | 'fartlek' | 'longão' | 'recuperação';
  volume: string;
  description: string;
  completed: boolean;
  points: number;
}

export interface Subscription {
  id: string;
  plan: 'mensal' | 'trimestral' | 'anual';
  value: number;
  paymentDate: string;
  paymentMethod: 'pix' | 'cartão';
  cardLastFour?: string;
  cardBrand?: string;
  active: boolean;
}

export interface Prize {
  id: string;
  name: string;
  description: string;
  points: number;
  image: string;
  available: boolean;
}

export interface EducationalContent {
  id: string;
  title: string;
  description: string;
  image: string;
  content: string;
  duration: string;
}