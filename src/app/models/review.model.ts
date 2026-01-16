export interface CreateReviewRequest {
  bookingId: number;
  rating: number;
  comment?: string;
}