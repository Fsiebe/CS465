

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

import { TripDataService } from '../trip-data.service';
import { TripCardComponent } from '../trip-card/trip-card.component';
import { TripEditComponent } from '../trip-edit/trip-edit.component';
import { LoginComponent } from '../../login/login.component';
import { AuthService } from '../../auth.service';
import { Trip } from '../trip-data.service';




@Component({
  selector: 'app-trip-list',
  standalone: true,
  imports: [
    CommonModule,
    TripCardComponent,
    TripEditComponent,
    LoginComponent
  ],
  templateUrl: './trip-list.component.html'
})
export class TripListComponent implements OnInit {

  trips: Trip[] = [];
  selectedTrip: Trip | null = null;

  constructor(
    private tripService: TripDataService,
    public auth: AuthService
  ) {}

  ngOnInit(): void {
    this.loadTrips();
  }

  loadTrips(): void {
    this.tripService.getTrips().subscribe({
      next: trips => this.trips = trips,
      error: err => console.error('Error loading trips', err)
    });
  }

  onTripSelected(trip: Trip): void {
    this.selectedTrip = { ...trip };
  }

  onAddNewTrip(): void {
    this.selectedTrip = {
      code: '',
      name: '',
      length: '',
      start: '',
      resort: '',
      perPerson: '',
      image: '',
      description: ''
    };
  }

  onTripSaved(): void {
    this.selectedTrip = null;
    this.loadTrips();
  }

  onCancelEdit(): void {
    this.selectedTrip = null;
  }
}

