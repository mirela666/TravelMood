import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { City } from '../models/city.model';

interface Favorite {
  id: number;
  cityId: number;
}

@Injectable({
  providedIn: 'root'
})
export class CityService {
  private readonly apiUrl = 'http://localhost:8080/api/cities';
  private readonly favoritesUrl = 'http://localhost:8080/api/favorites';

  constructor(private http: HttpClient) {}

  getCitiesFromApi(): Observable<City[]> {
    return this.http.get<City[]>(this.apiUrl);
  }

  getCityByIdFromApi(id: number): Observable<City> {
    return this.http.get<City>(`${this.apiUrl}/${id}`);
  }

  addFavorite(cityId: number): Observable<Favorite> {
    return this.http.post<Favorite>(
      `${this.favoritesUrl}/${cityId}`,
      {}
    );
  }

  getFavorites(): Observable<Favorite[]> {
    return this.http.get<Favorite[]>(this.favoritesUrl);
  }

  removeFavorite(cityId: number): Observable<void> {
    return this.http.delete<void>(
      `${this.favoritesUrl}/${cityId}`
    );
  }
}