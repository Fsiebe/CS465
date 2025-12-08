import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TripDataService, Trip } from '../trip-data.service';
import { TripCardComponent } from '../trip-card/trip-card.component';
import { TripEditComponent } from '../trip-edit/trip-edit.component';

@Component({
  selector: 'app-trip-list',
  standalone: true,
  imports: [CommonModule, TripCardComponent, TripEditComponent],
  templateUrl: './trip-list.component.html',
  styleUrls: ['./trip-list.component.css']
})
export class TripListComponent implements OnInit {

  trips: Trip[] = [];
  selectedTrip?: Trip;

  constructor(private tripService: TripDataService) {}

  ngOnInit(): void {
    this.loadTrips();
  }

  loadTrips(): void {
    this.tripService.getTrips().subscribe({
      next: trips => {
        this.trips = trips;
        console.log('Trips loaded:', trips);
      },
      error: err => {
        console.error('Error loading trips:', err);
      }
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
    this.loadTrips();
    this.selectedTrip = undefined;
  }

  onCancelEdit(): void {
    this.selectedTrip = undefined;
  }
}

