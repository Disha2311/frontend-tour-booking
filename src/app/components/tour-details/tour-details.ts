import { Component, OnInit, OnDestroy, ChangeDetectorRef, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { TourService } from '../../services/tour';
import { BookingService } from '../../services/booking';
import { AuthService } from '../../services/auth';
import { TourDetails } from '../../models';

@Component({
  selector: 'app-tour-details',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule
  ],
  templateUrl: './tour-details.html',
  styleUrls: ['./tour-details.css'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class TourDetailsComponent implements OnInit, OnDestroy {
  tour: TourDetails | null = null;
  bookingForm!: FormGroup;
  loading = true;
  bookingLoading = false;
  errorMessage = '';
  successMessage = '';
  isAuthenticated = false;
  private destroy$ = new Subject<void>();
  private currentTourId: number | null = null;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private formBuilder: FormBuilder,
    private tourService: TourService,
    private bookingService: BookingService,
    private authService: AuthService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    console.log('TourDetailsComponent ngOnInit called');
    this.isAuthenticated = this.authService.isAuthenticated();
    
    this.bookingForm = this.formBuilder.group({
      numberOfParticipants: [1, [Validators.required, Validators.min(1)]]
    });

    // Use paramMap observable to handle route changes
    this.route.paramMap
      .pipe(takeUntil(this.destroy$))
      .subscribe(params => {
        const tourId = Number(params.get('id'));
        console.log('Route param changed, new tourId:', tourId);
        
        // Only load if tourId changed
        if (tourId !== this.currentTourId) {
          this.currentTourId = tourId;
          this.loadTourDetails(tourId);
        }
      });
  }

  ngOnDestroy(): void {
    console.log('TourDetailsComponent destroyed');
    this.destroy$.next();
    this.destroy$.complete();
  }

  loadTourDetails(tourId: number): void {
    console.log('Loading tour details for ID:', tourId);
    this.loading = true;
    this.tour = null;
    this.errorMessage = '';
    
    this.tourService.getTourById(tourId)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (response) => {
          console.log('Tour details response:', response);
          console.log('Response.success:', response.success);
          console.log('Response.data:', response.data);
          console.log('Response.data keys:', Object.keys(response.data || {}));
          
          if (response.success) {
            this.tour = response.data;
            console.log('Tour data loaded:', this.tour);
            console.log('Tour title:', this.tour?.title);
            console.log('Tour description:', this.tour?.description);
            this.bookingForm.get('numberOfParticipants')?.setValidators([
              Validators.required,
              Validators.min(1),
              Validators.max(this.tour?.availableSlots || 100)
            ]);
            this.bookingForm.get('numberOfParticipants')?.updateValueAndValidity();
          } else {
            this.errorMessage = response.message;
            console.error('API returned success: false -', response.message);
          }
          this.loading = false;
          this.cdr.detectChanges();
          console.log('Loading set to false, tour is:', this.tour);
        },
        error: (error) => {
          console.error('Error loading tour details:', error);
          this.errorMessage = error.error?.message || 'Failed to load tour details. Make sure the backend API is running at https://localhost:50015/api';
          this.loading = false;
          this.cdr.detectChanges();
        }
      });
  }

  calculateTotalPrice(): number {
    if (!this.tour) return 0;
    const participants = this.bookingForm.get('numberOfParticipants')?.value || 1;
    return this.tour.price * participants;
  }

  onBookTour(): void {
    if (!this.isAuthenticated) {
      this.router.navigate(['/login'], { 
        queryParams: { returnUrl: this.router.url } 
      });
      return;
    }

    if (this.bookingForm.invalid || !this.tour) {
      return;
    }

    this.bookingLoading = true;
    this.errorMessage = '';
    this.successMessage = '';

    const bookingData = {
      tourId: this.tour.id,
      numberOfParticipants: this.bookingForm.value.numberOfParticipants
    };

    this.bookingService.createBooking(bookingData).subscribe({
      next: (response) => {
        if (response.success) {
          this.successMessage = 'Booking successful!';
          setTimeout(() => {
            this.router.navigate(['/bookings']);
          }, 2000);
        } else {
          this.errorMessage = response.message;
        }
        this.bookingLoading = false;
      },
      error: (error) => {
        this.errorMessage = error.error?.message || 'Booking failed. Please try again.';
        this.bookingLoading = false;
      }
    });
  }

  getStarArray(rating: number): number[] {
    return Array(Math.round(rating)).fill(0);
  }

  get f() {
    return this.bookingForm.controls;
  }
}