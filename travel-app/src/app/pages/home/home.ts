import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

import { City } from '../../models/city.model';
import { CityService } from '../../services/city.service';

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
  private readonly cityService = inject(CityService);

  isDarkMode = false;
  isLoading = false;
  showSuggestions = false;

  mode = '';
  searchText = '';
  assistantStep = 1;

  cities: City[] = [];
  suggestedCities: CityRecommendation[] = [];

  selectedVibes: string[] = [];
  selectedGroupType = '';
  selectedSeason = '';
  selectedBudgetStyle = '';

  readonly vibeOptions = [
  'Beach',
  'Snow',
  'Mountains',
  'Culture',
  'History',
  'Food',
  'Photo-worthy',
  'Nightlife',
  'Shopping',
  'Adventure',
  'Wellness',
  'Live music'
];

  readonly groupTypes = [
    'Young people',
    'Family',
    'Couple',
    'Solo'
  ];

  readonly seasons = [
    'Summer',
    'Winter',
    'Spring',
    'Autumn'
  ];

  readonly budgetStyles = [
    'Budget-friendly',
    'Standard',
    'Luxury'
  ];

  constructor() {
    this.loadCities();
  }

  get filteredCities(): City[] {
    const searchValue = this.searchText.trim().toLowerCase();

    if (!searchValue) {
      return [];
    }

    return this.cities.filter(city =>
      city.name.toLowerCase().includes(searchValue) ||
      city.country.toLowerCase().includes(searchValue)
    );
  }

  toggleDarkMode(): void {
    this.isDarkMode = !this.isDarkMode;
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
  this.suggestedCities = [];
}

  toggleVibe(vibe: string): void {
    if (this.selectedVibes.includes(vibe)) {
      this.selectedVibes = this.selectedVibes.filter(
        selectedVibe => selectedVibe !== vibe
      );
    } else {
      this.selectedVibes = [...this.selectedVibes, vibe];
    }

    this.clearSuggestions();
  }

  suggestDestinations(): void {
  this.suggestedCities = this.cities
    .filter(city => {
      const matchesVibes =
       this.selectedVibes.length === 0 ||
        this.selectedVibes.every(selectedVibe =>
        city.bestFor.some(cityVibe =>
       cityVibe.trim().toLowerCase() ===
       selectedVibe.trim().toLowerCase()
    )
  );

      const matchesGroup =
        this.selectedGroupType === '' ||
        city.groupTypes.includes(this.selectedGroupType);

      const matchesSeason =
        this.selectedSeason === '' ||
        city.seasons.includes(this.selectedSeason);

      const matchesBudget =
        this.selectedBudgetStyle === '' ||
        city.budgetStyle === this.selectedBudgetStyle;

      return (
        matchesVibes &&
        matchesGroup &&
        matchesSeason &&
        matchesBudget
      );
    })
    .map(city => ({
      city,
      score: 1
    }));

  this.showSuggestions = true;
  this.assistantStep = 5;
}
  private loadCities(): void {
    this.cityService.getCitiesFromApi().subscribe({
      next: citiesFromBackend => {
        this.cities = citiesFromBackend.map(city =>
          this.normalizeCity(city)
        );
      },
      error: error => {
        console.error('Could not load cities from backend:', error);
        this.cities = [];
      }
    });
    console.log(
  this.cities.map(city => ({
    name: city.name,
    bestFor: city.bestFor
  }))
);
  }

  private normalizeCity(city: City): City {
    return {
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
    };
  }

  private resetAssistant(): void {
    this.searchText = '';
    this.assistantStep = 1;

    this.selectedVibes = [];
    this.selectedGroupType = '';
    this.selectedSeason = '';
    this.selectedBudgetStyle = '';

    this.clearSuggestions();
  }

  private clearSuggestions(): void {
    this.showSuggestions = false;
    this.isLoading = false;
    this.suggestedCities = [];
  }
}