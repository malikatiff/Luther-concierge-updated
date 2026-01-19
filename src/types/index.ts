export interface BookingData {
  serviceType: string;
  pickupLocation: string;
  dropoffLocation: string;
  date: string;
  time: string;
  passengers: number;
  vehiclePreference: string;
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
}

export interface Service {
  id: string;
  name: string;
  description: string;
  features: string[];
  icon: string;
}

export interface Vehicle {
  id: string;
  name: string;
  category: string;
  capacity: number;
  luggage: number;
  image: string;
  amenities: string[];
  hourlyRate: number;
}

export interface ConversationState {
  isActive: boolean;
  isListening: boolean;
  isSpeaking: boolean;
  currentStep: string;
  bookingData: Partial<BookingData>;
  conversationHistory: Array<{ role: 'user' | 'luther'; message: string }>;
}
