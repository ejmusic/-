export interface MenuItem {
  name: string;
  price: number;
  description: string;
  image: string;
  isSignature?: boolean;
}

export interface Review {
  id: string;
  user: string;
  rating: number;
  comment: string;
  date: string;
  profilePic?: string;
}

export interface Restaurant {
  id: string;
  name: string;
  nameKo: string;
  category: 'Korean' | 'Chinese' | 'Japanese' | 'Western';
  tagline: string;
  description: string;
  location: string;
  rating: number;
  reviewCount: number;
  distance: number; // in meters from campus
  durationWalking: number; // in minutes
  phone: string;
  operatingHours: string;
  averagePrice: string;
  heroImage: string;
  additionalImages: string[];
  menu: MenuItem[];
  features: string[];
  reviews: Review[];
  mapCoords: { x: number; y: number }; // Relative coordinates on the campus grid (0-100)
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

export interface Reservation {
  id: string;
  restaurantId: string;
  restaurantName: string;
  userName: string;
  partySize: number;
  date: string;
  time: string;
  status: 'pending' | 'confirmed' | 'cancelled';
}

export interface Waitlist {
  id: string;
  restaurantId: string;
  restaurantName: string;
  userName: string;
  partySize: number;
  phone: string;
  queueNumber: number;
  status: 'waiting' | 'called' | 'completed';
}
