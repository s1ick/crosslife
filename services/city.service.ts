import { Injectable, signal } from '@angular/core';
import { City } from '../src/app/models/city.model';
import catalog from './data.json';

@Injectable({ providedIn: 'root' })
export class CityService {
  readonly cities = signal<City[]>(catalog.data).asReadonly();
}
