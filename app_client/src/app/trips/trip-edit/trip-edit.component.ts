import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Trip, TripDataService } from '../trip-data.service';

@Component({
  selector: 'app-trip-edit',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './trip-edit.component.html',
  styleUrls: ['./trip-edit.component.css']
})
export class TripEditComponent {
  @Input() trip!: Trip;
  @Output() saved = new EventEmitter<void>();
  @Output() cancel = new EventEmitter<void>();

  constructor(private tripDataService: TripDataService) {}

  onSubmit(): void {
    if (!this.trip.code) {
      alert('Code is required');
      return;
    }

    const isNew = !this.trip._id;

    if (isNew) {
      this.tripDataService.addTrip(this.trip).subscribe({
        next: () => this.saved.emit(),
        error: err => console.error('Error adding trip', err)
      });
    } else {
      this.tripDataService.updateTrip(this.trip.code, this.trip).subscribe({
        next: () => this.saved.emit(),
        error: err => console.error('Error updating trip', err)
      });
    }
  }

  onCancel(): void {
    this.cancel.emit();
  }
}

