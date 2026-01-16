import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { BookingService } from '../../services/booking';
import { ReviewService } from '../../services/review';
import { Booking } from '../../models';

@Component({
  selector: 'app-create-review',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './create-review.html',
  styleUrls: ['./create-review.css']
})
export class CreateReviewComponent implements OnInit {
  reviewForm!: FormGroup;
  booking: Booking | null = null;
  loading = true;
  submitting = false;
  errorMessage = '';
  successMessage = '';
  hoveredRating = 0;

  constructor(
    private formBuilder: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private bookingService: BookingService,
    private reviewService: ReviewService
  ) {}

  ngOnInit(): void {
    this.reviewForm = this.formBuilder.group({
      rating: [0, [Validators.required, Validators.min(1), Validators.max(5)]],
      comment: ['', [Validators.maxLength(1000)]]
    });

    const bookingId = Number(this.route.snapshot.paramMap.get('id'));
    this.loadBooking(bookingId);
  }

  loadBooking(bookingId: number): void {
    this.bookingService.getBookingById(bookingId).subscribe({
      next: (response) => {
        if (response.success) {
          this.booking = response.data;
          
          if (!this.booking.canReview) {
            this.errorMessage = 'This booking cannot be reviewed at this time.';
          }
        } else {
          this.errorMessage = response.message;
        }
        this.loading = false;
      },
      error: (error) => {
        this.errorMessage = 'Failed to load booking details.';
        this.loading = false;
      }
    });
  }

  setRating(rating: number): void {
    this.reviewForm.patchValue({ rating });
  }

  onSubmit(): void {
    if (this.reviewForm.invalid || !this.booking) {
      return;
    }

    this.submitting = true;
    this.errorMessage = '';
    this.successMessage = '';

    const reviewData = {
      bookingId: this.booking.id,
      rating: this.reviewForm.value.rating,
      comment: this.reviewForm.value.comment
    };

    this.reviewService.createReview(reviewData).subscribe({
      next: (response) => {
        if (response.success) {
          this.successMessage = 'Review submitted successfully!';
          setTimeout(() => {
            this.router.navigate(['/bookings']);
          }, 2000);
        } else {
          this.errorMessage = response.message;
          this.submitting = false;
        }
      },
      error: (error) => {
        this.errorMessage = error.error?.message || 'Failed to submit review.';
        this.submitting = false;
      }
    });
  }

  get f() {
    return this.reviewForm.controls;
  }

  getRatingArray(): number[] {
    return [1, 2, 3, 4, 5];
  }
}