import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';

import { City } from '../../models/city.model';
import { CityService } from '../../services/city.service';

@Component({
  selector: 'app-city-details',
  imports: [RouterLink],
  templateUrl: './city-details.html',
  styleUrl: './city-details.css'
})
export class CityDetails {
  private readonly route = inject(ActivatedRoute);
  private readonly cityService = inject(CityService);

  city?: City;
  cityNotFound = false;
  isSaved = false;

  constructor() {
    this.initializeCity();
  }

  toggleSave(): void {
    if (!this.city) {
      return;
    }

    if (this.isSaved) {
      this.removeFromFavorites(this.city.id);
    } else {
      this.addToFavorites(this.city.id);
    }
  }

  shareDestination(): void {
    navigator.clipboard
      .writeText(window.location.href)
      .then(() => {
        alert('Destination link copied!');
      })
      .catch(error => {
        console.error('Could not copy destination link:', error);
        alert('Could not copy the link.');
      });
  }

  private initializeCity(): void {
    const cityId = Number(this.route.snapshot.paramMap.get('id'));
    const cityFromState = history.state.city as City | undefined;

    if (cityFromState) {
      this.setCity(cityFromState);
      return;
    }

    if (!cityId) {
      this.cityNotFound = true;
      return;
    }

    this.loadCity(cityId);
  }

  private loadCity(cityId: number): void {
    this.cityService.getCityByIdFromApi(cityId).subscribe({
      next: city => {
        this.setCity(city);
      },
      error: error => {
        console.error('Could not load city:', error);
        this.city = undefined;
        this.cityNotFound = true;
      }
    });
  }

  private setCity(city: City): void {
    this.city = city;
    this.cityNotFound = false;
    this.isSaved = false;

    this.checkIfSaved(city.id);
  }

  private checkIfSaved(cityId: number): void {
    this.cityService.getFavorites().subscribe({
      next: favorites => {
        this.isSaved = favorites.some(
          favorite => favorite.cityId === cityId
        );
      },
      error: error => {
        console.error('Could not load favorites:', error);
        this.isSaved = false;
      }
    });
  }

 private addToFavorites(cityId: number): void {
  this.isSaved = true;

  this.cityService.addFavorite(cityId).subscribe({
    next: () => {
      alert('Destination saved to favorites!');
    },
    error: error => {
      this.isSaved = false;
      console.error('Could not save favorite:', error);
      alert('Could not save destination.');
    }
  });
}

private removeFromFavorites(cityId: number): void {
  this.isSaved = false;

  this.cityService.removeFavorite(cityId).subscribe({
    next: () => {
      alert('Destination removed from favorites.');
    },
    error: error => {
      this.isSaved = true;
      console.error('Could not remove favorite:', error);
      alert('Could not remove destination.');
    }
  });
}
}