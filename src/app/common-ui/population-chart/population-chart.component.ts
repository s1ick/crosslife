import { Component, Input, ElementRef, ViewChild, AfterViewInit, OnChanges, OnDestroy } from '@angular/core';
import { Chart, BarController, BarElement, CategoryScale, LinearScale, Tooltip, ChartData } from 'chart.js';
import { City } from '../../models/city.model';

Chart.register(BarController, BarElement, CategoryScale, LinearScale, Tooltip);

@Component({
  selector: 'app-population-chart',
  standalone: true,
  template: '<canvas #plot role="img" aria-label="Население выбранных городов"></canvas>',
  styles: [':host { position: relative; display: block; height: 320px; background: white; margin-block: 16px; }']
})
export class PopulationChartComponent implements AfterViewInit, OnChanges, OnDestroy {
  @Input() region1Data: City[] = [];
  @Input() region2Data: City[] = [];
  @ViewChild('plot') private plot!: ElementRef<HTMLCanvasElement>;
  private chart?: Chart<'bar', number[], string>;

  ngAfterViewInit(): void {
    this.chart = new Chart(this.plot.nativeElement, {
      type: 'bar',
      data: this.data(),
      options: {
        animation: false,
        maintainAspectRatio: false,
        scales: { y: { beginAtZero: true } }
      }
    });
  }

  ngOnChanges(): void {
    if (!this.chart) return;
    this.chart.data = this.data();
    this.chart.update();
  }

  ngOnDestroy(): void {
    this.chart?.destroy();
  }

  snapshot(): string {
    return this.plot.nativeElement.toDataURL('image/png');
  }

  private data(): ChartData<'bar', number[], string> {
    const cities = [...this.region1Data, ...this.region2Data];
    return {
      labels: cities.map(city => city.name),
      datasets: [{
        label: 'Население',
        data: cities.map(city => city.population),
        backgroundColor: cities.map((_, i) => i < this.region1Data.length ? '#17679e' : '#c35038')
      }]
    };
  }
}
