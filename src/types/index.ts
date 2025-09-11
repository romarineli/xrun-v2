export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  birthDate: string;
  gender: 'Homem' | 'Mulher';
  // height: number;
  // weight: number;
  password: string;
  // goals: string[];
  targetDistance: '5km' | '10km' | '21km' | '42km';
  availableDays: string[];
  xrunPoints: number;
  instagramProfile?: string;
  photo?: string;
  stravaConnected: boolean;
  state?: string;
  city?: string;
  stravaClube?: boolean;
  instagramClube?: boolean;
  whatsappClube?: boolean;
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
  dayWeekly: string;
  date: string;
  type: 'Intervalado' | 'Fartlek' | 'Longão' | 'Regenerativo' | 'Tempo Run' | 'Teste 12 Minutos';
  volume: string;
  distance: string;
  description: string;
  done: boolean;
  scored: boolean;
  sync: boolean;
  points: number;
  completed: boolean
}

export interface Subscription {
  id: string;
  plan: 'mensal' | 'trimestral' | 'anual';
  value: number;
  paymentDate: string;
  paymentMethod: string;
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

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  available: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface SavedCard {
  id: string;
  lastFour: string;
  brand: string;
  name: string;
}

export interface WeekRange {
  startDate: string;
  endDate: string;
  start: Date;
  end: Date;
}