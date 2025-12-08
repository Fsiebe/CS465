import { Component } from '@angular/core';
import { TripListComponent } from './trips/trip-list/trip-list.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [TripListComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'Travlr Admin';
}

