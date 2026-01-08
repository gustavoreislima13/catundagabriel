
export interface Perfume {
  id: string;
  name: string;
  brand: string;
  price: number;
  imageUrl: string;
  description: string;
  notes: {
    top: string[];
    heart: string[];
    base: string[];
  };
  characteristics: {
    intensity: number;
    sweetness: number;
    freshness: number;
    longevity: number;
  };
}

export interface CartItem extends Perfume {
  quantity: number;
}

export interface NewsItem {
  title: string;
  link: string;
  snippet: string;
}

export enum QuizStep {
  START,
  MOOD,
  INTENSITY,
  NOTES,
  RESULT
}

export interface QuizState {
  mood: string;
  intensity: number;
  notesPreference: string[];
}
