import { Component, Input, ViewChild, ElementRef, OnChanges, AfterViewInit, OnDestroy } from '@angular/core';
import * as L from 'leaflet';

@Component({
  selector: 'app-leaflet-map',
  standalone: true,
  template: '<div #container aria-label="Карта города"></div>',
})
export class LeafletMapComponent implements OnChanges, AfterViewInit, OnDestroy {
  @Input() lat = 0;
  @Input() lng = 0;
  @ViewChild('container') private container!: ElementRef<HTMLDivElement>;
  private map?: L.Map;
  private marker?: L.Marker;

  ngAfterViewInit(): void {
    const point = L.latLng(this.lat, this.lng);
    const icon = L.icon({
      iconRetinaUrl: 'assets/leaflet/marker-icon-2x.png',
      iconUrl: 'assets/leaflet/marker-icon.png',
      shadowUrl: 'assets/leaflet/marker-shadow.png',
      iconSize: [25, 41],
      iconAnchor: [12, 41],
      shadowSize: [41, 41],
    });
    this.map = L.map(this.container.nativeElement).setView(point, 13);
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors'
    }).addTo(this.map);
    this.marker = L.marker(point, { icon }).addTo(this.map);
    this.map.on('click', () => this.setInteractive(true));
    this.lockMap();
  }

  ngOnChanges(): void {
    if (!this.map) return;
    const point = L.latLng(this.lat, this.lng);
    this.map.setView(point, this.map.getZoom());
    this.marker?.setLatLng(point);
    this.lockMap();
  }

  lockMap(): void { this.setInteractive(false); }

  private setInteractive(enabled: boolean): void {
    const map = this.map;
    if (!map) return;
    for (const handler of [map.dragging, map.touchZoom, map.doubleClickZoom,
      map.scrollWheelZoom, map.boxZoom, map.keyboard]) {
      if (enabled) handler.enable();
      else handler.disable();
    }
    map.getContainer().style.cursor = enabled ? 'grab' : 'pointer';
  }

  ngOnDestroy(): void {
    this.map?.remove();
  }
}
