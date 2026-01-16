import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { TourService } from '../../services/tour';
import { Tour } from '../../models';

@Component({
  selector: 'app-tour-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './tour-list.html',
  styleUrls: ['./tour-list.css']
})
export class TourListComponent implements OnInit {
  tours: Tour[] = [];
  loading = true;
  errorMessage = '';

  constructor(
    private tourService: TourService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadTours();
  }

loadTours(): void {
  console.log('API call started');

  this.tourService.getAllTours().subscribe({
    next: (response: any) => {
      console.log('FULL RESPONSE 👉', response);
      console.log('RESPONSE.DATA 👉', response.data);

      this.tours = response.data;   // ⭐ THIS IS KEY
      this.loading = false;
      this.cdr.detectChanges();  // ⭐ Force change detection
      console.log('LOADING SET TO FALSE 👉', this.loading);
      console.log('TOURS ASSIGNED 👉', this.tours);
    },
    error: (err) => {
      console.error('API ERROR 👉', err);
      this.errorMessage = 'Failed to load tours';
      this.loading = false;
    }
  });
}
  viewTourDetails(tourId: number): void {
    this.router.navigate(['/tours', tourId]);
  }

  getStarArray(rating: number): number[] {
    return Array(Math.round(rating)).fill(0);
  }
}