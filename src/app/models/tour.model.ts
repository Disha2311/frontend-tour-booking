export interface Tour {
  id: number;
  title: string;
  description: string;
  destination: string;
  duration: number;
  price: number;
  maxParticipants: number;
  startDate: Date;
  endDate: Date;
  imageUrl: string;
  availableSlots: number;
  averageRating: number;
  totalReviews: number;
}

export interface TourDetails extends Tour {
  reviews?: Review[];
}

export interface Review {
  id: number;
  bookingId: number;
  userName: string;
  rating: number;
  comment?: string;
  createdAt: Date;
}