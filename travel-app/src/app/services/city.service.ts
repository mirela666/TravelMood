import { Injectable } from '@angular/core';
import { City } from '../models/city.model';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
@Injectable({
  providedIn: 'root'
})
export class CityService {
  private apiUrl = 'http://localhost:8080/api/cities';

constructor(private http: HttpClient) {}

  private cities: City[] = [
    {
  id: 1,
  name: 'Rome',
  country: 'Italy',
  description: 'Rome is one of the oldest cities in the world, famous for its ancient history, iconic landmarks like the Colosseum and Vatican City, authentic Italian cuisine, and vibrant atmosphere. It is the perfect destination for history lovers, food enthusiasts and anyone looking to experience the heart of Italy.',
  shortTagline: 'Best for history and authentic Italian food',
  mustVisit: ['Colosseum', 'Trevi Fountain', 'Vatican City'],
  bestFor: ['Culture', 'Food', 'Photo-worthy'],
  groupTypes: ['Couple', 'Family', 'Solo'],
  seasons: ['Spring', 'Autumn'],
  budgetStyle: 'Standard',
  averageBudget: 180,
 photoSpots: [
  {
    name: 'Trevi Fountain',
    imageUrl: 'https://images.unsplash.com/photo-1525874684015-58379d421a52'
  },
  {
    name: 'Spanish Steps',
    imageUrl: 'https://romesite.com/images/spanish_steps.webp'
  },
  {
    name: 'Colosseum viewpoint',
    imageUrl: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5'
  }
],
  topAttractions: [
  'Colosseum',
  'Trevi Fountain',
  'Roman Forum',
  'Pantheon',
  'Vatican Museums'
],
bestCafes: [
  'Sant’Eustachio Il Caffè',
  'Tazza d’Oro',
  'Roscioli Caffè'
],
bestRestaurants: [
  'Trattoria Da Enzo al 29',
  'Roscioli',
  'Felice a Testaccio'
],
localFoods: ['Carbonara', 'Cacio e Pepe', 'Supplì', 'Tiramisu'],
weatherInfo: 'Mild springs, hot summers and pleasant autumns.',
bestTimeToVisit: 'April - June, September - October',
travelTips: [
  'Wear comfortable shoes because of cobblestone streets (avoid high heels).',
  'Book Colosseum tickets online to skip the long lines.',
  'Visit Trevi Fountain early in the morning to avoid crowds and get the best photos.',
  'Avoid restaurants directly next to tourist attractions as they tend to be overpriced and lower quality.',
],
recommendedStay: '3–4 days',
  imageUrl: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5'
},
    {
  id: 2,
  name: 'Barcelona',
  country: 'Spain',
 description: 'Barcelona is a vibrant Mediterranean city known for its stunning beaches, unique architecture by Antoni Gaudí, lively nightlife, and delicious Spanish cuisine. It is an ideal destination for travelers who enjoy culture, relaxation, and unforgettable seaside experiences.',
  shortTagline: 'Best for beaches and nightlife',
  mustVisit: ['Sagrada Familia', 'Park Güell', 'Gothic Quarter'],
  bestFor: ['Beach', 'Nightlife', 'Food', 'Photo-worthy'],
  groupTypes: ['Young people', 'Couple'],
  seasons: ['Summer', 'Spring'],
  budgetStyle: 'Standard',
  averageBudget: 170,
  photoSpots: [
  { name: 'Park Güell', imageUrl: 'https://boozecruisebarcelona.com/wp-content/uploads/2022/10/parc-guell-4.jpg' },
  { name: 'Bunkers del Carmel', imageUrl: 'https://image-proxy.libere.app/images/jpg:1920/plain/https://air-production-cms-uploads.storage.googleapis.com/uploads/2024/05/10083456/barcelona-desde-el-cielo.jpg@jpg' }
],
topAttractions: [
  'Sagrada Família',
  'Park Güell',
  'Casa Batlló',
  'La Rambla',
  'Barceloneta Beach'
],
bestCafes: [
  'Satan’s Coffee Corner',
  'Nomad Coffee',
  'Federal Café'
],
bestRestaurants: [
  'Ciutat Comtal',
  'Can Culleretes',
  'Bodega Biarritz 1881'
],
localFoods: ['Paella', 'Patatas Bravas', 'Crema Catalana', 'Bombas'],
travelTips: [
  'Book Park Güell and Sagrada Família tickets early to avoid long lines.',
  'Be careful with pickpockets in crowded areas like La Rambla.',
  'Use the metro to move around quickly and efficiently.',
  'Go to Barceloneta in the morning for a quieter beach experience.'
],
weatherInfo: 'Warm Mediterranean weather with sunny summers.',
bestTimeToVisit: 'May - June, September',
recommendedStay: '3–5 days',
  imageUrl: 'https://images.unsplash.com/photo-1539037116277-4db20889f2d4'
},
    {
  id: 3,
  name: 'Milan',
  country: 'Italy',
  description: 'Milan is Italy’s fashion and design capital, famous for luxury shopping, modern lifestyle, elegant architecture, and vibrant nightlife. It perfectly combines historical landmarks with contemporary culture, making it a must-visit destination for fashion lovers and city explorers.',
  shortTagline: 'Best for fashion and luxury shopping',
  mustVisit: ['Duomo di Milano', 'Galleria Vittorio Emanuele II', 'Navigli'],
  bestFor: ['Luxury', 'Shopping', 'Nightlife'],
  groupTypes: ['Young people', 'Couple'],
  seasons: ['Spring', 'Autumn'],
  budgetStyle: 'Luxury',
  averageBudget: 260,
 photoSpots: [
  {
    name: 'Duomo Rooftop',
    imageUrl: 'https://www.pelago.com/img/products/IT-Italy/milan-duomo-rooftop-tour/21d365b5-9ad8-4ba7-b7f1-609ddcf60936_milan-duomo-rooftop-tour.jpg'
  },
  {
    name: 'Galleria Vittorio Emanuele II',
    imageUrl: 'https://pohcdn.com/sites/default/files/styles/paragraph__hero_banner__hb_image__1880bp/public/hero_banner/Gallery-of-Victor-Emmanuel-II.jpg'
  },
  {
    name: 'Navigli canals',
    imageUrl: 'https://www.walksofitaly.com/blog/wp-content/uploads/2013/07/6643540285_8a2c578209_z.jpg'
  }
],
topAttractions: [
  'Duomo di Milano',
  'Galleria Vittorio Emanuele II',
  'Navigli',
  'Sforza Castle',
  'Brera District'
],
bestCafes: [
  'Pavé',
  'Marchesi 1824',
  'Orsonero Coffee'
],
bestRestaurants: [
  'Ratanà',
  'Trippa',
  'Giacomo Milano'
],
localFoods: ['Risotto alla Milanese', 'Cotoletta alla Milanese', 'Panettone', 'Aperitivo'],
weatherInfo: 'Cool winters, warm summers and elegant spring weather.',
travelTips: [
  'Book Duomo rooftop tickets in advance to avoid long lines.',
  'Dress stylishly for restaurants and nightlife because Milan is a fashion capital.',
  'Try aperitivo in the evening for a unique Milanese experience.',
  'Use trams and metro for easy transportation around the city.',
],
recommendedStay: '2–3 days',
bestTimeToVisit: 'April - June, September - October',
  imageUrl: 'https://live.staticflickr.com/65535/28857478302_9845b4e382_b.jpg'
},
{
  id: 4,
  name: 'Paris',
  country: 'France',
  description: 'Paris is one of the world’s most iconic cities, celebrated for its art, fashion, elegant cafés, and romantic atmosphere. From the Eiffel Tower to the Louvre Museum, every corner of the city offers history, culture, and unforgettable experiences.',
  shortTagline: 'Best for romance, art and iconic landmarks',
  mustVisit: ['Eiffel Tower', 'Louvre Museum', 'Montmartre'],
  bestFor: ['Culture', 'Food', 'Photo-worthy', `Shopping`],
  groupTypes: ['Couple', 'Family'],
  seasons: ['Spring', 'Autumn'],
  budgetStyle: 'Luxury',
  averageBudget: 240,

topAttractions: [
  'Eiffel Tower',
  'Louvre Museum',
  'Arc de Triomphe',
  'Montmartre',
  'Notre-Dame'
],
bestCafes: [
  'Café de Flore',
  'Les Deux Magots',
  'KB CaféShop'
],
bestRestaurants: [
  'Bouillon Chartier',
  'Le Relais de l’Entrecôte',
  'Septime'
], 
localFoods: ['Croissant', 'Crêpes', 'Escargots', 'Macarons'],
travelTips: [
  'Buy museum tickets online to avoid long queues.',
  'Visit popular landmarks early in the morning to avoid crowds and get better photos.',
  'Use the metro instead of taxis to save time and money.',
  'Be careful with tourist scams around crowded attractions.'
],
recommendedStay: '4–5 days',
weatherInfo: 'Mild weather most of the year, with cool winters and warm summers.',
bestTimeToVisit: 'April - June, September - October',
photoSpots: [
  {
    name: 'Trocadéro',
    imageUrl: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34'
  },
  {
    name: 'Montmartre',
    imageUrl: 'https://www.parisperfect.com/blog/wp-content/uploads/2025/06/paris-perfect-guide-montmartre.jpg'
  },
  {
    name: 'Pont Alexandre III',
    imageUrl: 'https://paris.cityxee.com/wp-content/uploads/Pont-Alexandre-III-Paris-Sunset.jpg'
  }
],
  imageUrl: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34'
}
  ];

  getCities(): City[] {
    return this.cities;
  }

  getCitiesFromApi(): Observable<City[]> {
    return this.http.get<City[]>(this.apiUrl);
  }
}