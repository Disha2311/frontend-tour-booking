import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, timeout } from 'rxjs';
import { environment } from '../../environments/environment';
import { Tour } from '../models/tour.model';
import { ApiResponse } from '../models/api-response.model';

@Injectable({
  providedIn: 'root'
})
export class TourService {
  private apiUrl = `${environment.apiUrl}/tours`;

  constructor(private http: HttpClient) {}

  getAllTours(): Observable<any> {
    console.log('Fetching tours from:', this.apiUrl);
    return this.http.get<any>(this.apiUrl).pipe(
      timeout(10000) // 10 second timeout
    );
  }

  getTourById(id: number): Observable<any> {
    const url = `${this.apiUrl}/${id}`;
    console.log('Fetching tour from:', url);
    return this.http.get<any>(url).pipe(
      timeout(10000) // 10 second timeout
    );
  }
}
