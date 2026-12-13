import { Component, inject } from '@angular/core';
import { CityService } from '../../../../services/city.service';
import { MenuItem } from '../../models/city.model';
import { CommonModule } from '@angular/common';
import { CardComponent } from '../../components/card/card.component';
import { ListComponent } from '../../components/list/list.component';
import { ListSectionComponent } from '../../common-ui/list-section/list-section.component';
import { LeafletMapComponent } from '../../common-ui/leaflet-map/leaflet-map.component';

@Component({
  selector: 'app-about-regions',
  standalone: true,
  imports: [
    CommonModule,
    CardComponent,
    ListComponent,
    ListSectionComponent,
    LeafletMapComponent,
  ],
  templateUrl: './about-regions.component.html',
  styleUrls: ['./about-regions.component.scss'],
})
export class AboutRegionsComponent {
  private readonly regions = inject(CityService).cities();
  readonly items: MenuItem[] = this.regions.map(({ id, name }) => ({
    id, label: name, icon: 'location_city',
  }));
  get itemsByCity(): MenuItem | null {
    return this.items.find(item => item.id === this.selectedCity?.id) ?? null;
  }
  selectedCity = this.regions.find(city => city.id === 1) ?? this.regions[0];
  imageUnavailable = false;

  selectRegion(item: MenuItem): void {
    const city = this.regions.find(candidate => candidate.id === item.id);
    if (city && city !== this.selectedCity) {
      this.selectedCity = city;
      this.imageUnavailable = false;
    }
  }
}
