export interface PhotoSpot {
  name: string;
  imageUrl: string;
}

export interface City {
  id: number;
  name: string;
  country: string;
  description: string;
  shortTagline: string;

  mustVisit: string[];
  bestFor: string[];
  groupTypes: string[];
  seasons: string[];

  budgetStyle: 'Budget-friendly' | 'Standard' | 'Luxury';
  averageBudget: number;

  photoSpots: PhotoSpot[];

  topAttractions: string[];
  bestCafes: string[];
  bestRestaurants: string[];
  localFoods: string[];

  weatherInfo: string;
  bestTimeToVisit: string;
  recommendedStay: string;

  travelTips: string[];

  imageUrl: string;
}