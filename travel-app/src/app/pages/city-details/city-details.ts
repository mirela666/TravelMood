import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CityService } from '../../services/city.service';
import { City } from '../../models/city.model';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-city-details',
  imports: [RouterLink],
  templateUrl: './city-details.html',
  styleUrl: './city-details.css'
})
export class CityDetails {
  private route = inject(ActivatedRoute);
  private cityService = inject(CityService);

  city?: City;
  isSaved = false;

toggleSave(): void {
  this.isSaved = !this.isSaved;
}
shareDestination(): void {
  navigator.clipboard.writeText(window.location.href);
  alert('Destination link copied!');
}
  constructor() {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.city = this.cityService
      .getCities()
      .find(city => city.id === id);
  }
}