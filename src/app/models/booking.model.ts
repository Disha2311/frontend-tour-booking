export interface CreateBookingRequest {
  tourId: number;
  numberOfParticipants: number;
}

export interface Booking {
  id: number;
  userId: number;
  tourId: number;
  tourTitle: string;
  tourDestination: string;
  tourStartDate: Date;
  tourEndDate: Date;
  bookingDate: Date;
  numberOfParticipants: number;
  totalPrice: number;
  status: string;
  paymentStatus: string;
  canReview: boolean;
  hasReview: boolean;
}