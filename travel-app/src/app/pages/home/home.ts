import { Component, inject } from '@angular/core';
import { CityService } from '../../services/city.service';
import { City } from '../../models/city.model';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

interface CityRecommendation {
  city: City;
  score: number;
}

@Component({
  selector: 'app-home',
  imports: [FormsModule, RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {
  private cityService = inject(CityService);

  isDarkMode = false;
  isLoading = false;

  mode = '';
  searchText = '';
  assistantStep = 1;

  cities: City[] = [];
  suggestedCities: CityRecommendation[] = [];

  selectedVibes: string[] = [];
  selectedGroupType = '';
  selectedSeason = '';
  selectedBudgetStyle = '';
  showSuggestions = false;

  vibeOptions = [
    'Beach',
    'Snow',
    'Mountains',
    'Culture',
    'Food',
    'Photo-worthy',
    'Nightlife',
    'Shopping',
    'Adventure',
    'Wellness',
    'Live music'
  ];

  groupTypes = ['Young people', 'Family', 'Couple', 'Solo'];
  seasons = ['Summer', 'Winter', 'Spring', 'Autumn'];
  budgetStyles = ['Budget-friendly', 'Standard', 'Luxury'];

  constructor() {
    this.loadCities();
  }

  toggleDarkMode(): void {
    this.isDarkMode = !this.isDarkMode;
  }

  loadCities(): void {
    this.cityService.getCitiesFromApi().subscribe({
      next: (citiesFromBackend) => {
        this.cities = citiesFromBackend.map(city => ({
          ...city,
          mustVisit: city.mustVisit ?? [],
          bestFor: city.bestFor ?? [],
          groupTypes: city.groupTypes ?? [],
          seasons: city.seasons ?? [],
          photoSpots: city.photoSpots ?? [],
          topAttractions: city.topAttractions ?? [],
          bestCafes: city.bestCafes ?? [],
          bestRestaurants: city.bestRestaurants ?? [],
          localFoods: city.localFoods ?? [],
          travelTips: city.travelTips ?? [],
          weatherInfo: city.weatherInfo ?? '',
          bestTimeToVisit: city.bestTimeToVisit ?? '',
          recommendedStay: city.recommendedStay ?? ''
        }));

        console.log('Cities loaded from backend:', this.cities);
      },
      error: (error) => {
        console.error('Could not load cities from backend:', error);
      }
    });
  }

  get filteredCities(): City[] {
    if (!this.searchText.trim()) {
      return [];
    }

    const searchValue = this.searchText.toLowerCase().trim();

    return this.cities.filter(city =>
      city.name.toLowerCase().includes(searchValue) ||
      city.country.toLowerCase().includes(searchValue)
    );
  }

  chooseMode(selectedMode: string): void {
    this.mode = selectedMode;
    this.searchText = '';
    this.assistantStep = 1;

    this.selectedVibes = [];
    this.selectedGroupType = '';
    this.selectedSeason = '';
    this.selectedBudgetStyle = '';

    this.showSuggestions = false;
    this.isLoading = false;
    this.suggestedCities = [];
  }

  toggleVibe(vibe: string): void {
    if (this.selectedVibes.includes(vibe)) {
      this.selectedVibes = this.selectedVibes.filter(v => v !== vibe);
    } else {
      this.selectedVibes.push(vibe);
    }

    this.showSuggestions = false;
    this.suggestedCities = [];
  }

  suggestDestinations(): void {
    this.suggestedCities = this.cities
      .map(city => {
        let score = 0;

        if (city.bestFor.some(tag => this.selectedVibes.includes(tag))) {
          score++;
        }

        if (city.groupTypes.includes(this.selectedGroupType)) {
          score++;
        }

        if (city.seasons.includes(this.selectedSeason)) {
          score++;
        }

        if (city.budgetStyle === this.selectedBudgetStyle) {
          score++;
        }

        return { city, score };
      })
      .filter(result => result.score > 0)
      .sort((a, b) => b.score - a.score);

    this.showSuggestions = true;
    this.assistantStep = 5;
  }
}