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

  photoSpots: {
    name: string;
    imageUrl: string;
  }[];

  topAttractions: string[];
  bestCafes: string[];
  bestRestaurants: string[];
  localFoods: string[];
  weatherInfo: string;
  bestTimeToVisit: string;
  travelTips: string[];
  recommendedStay: string;

  averageBudget: number;
  imageUrl: string;
}