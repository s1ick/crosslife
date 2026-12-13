import { Component, ViewChild, computed, inject, signal } from '@angular/core';
import { ButtonsComponent } from '../../components/buttons/buttons.component';
import { SelectComponent } from '../../common-ui/select/select.component';
import { PopulationChartComponent } from '../../common-ui/population-chart/population-chart.component';
import { TipsComponent } from '../../common-ui/tips/tips.component';
import { CityService } from '../../../../services/city.service';
import { City } from '../../models/city.model';

type Group = 'first' | 'second';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [TipsComponent, SelectComponent, ButtonsComponent, PopulationChartComponent],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
})
export class HomeComponent {
  @ViewChild(PopulationChartComponent) private chart?: PopulationChartComponent;

  readonly cities = inject(CityService).cities;
  readonly groups = signal<Record<Group, City[]>>({ first: [], second: [] });
  readonly editing = signal<Group | null>(null);
  readonly exporting = signal(false);
  readonly error = signal('');
  readonly valid = computed(() => this.groups().first.length >= 2 && this.groups().second.length === 1);

  select(group: Group, items: City[]): void {
    this.groups.update(current => ({
      ...current,
      [group]: group === 'first' ? items : items.slice(0, 1)
    }));
    this.error.set('');
  }

  remove(group: Group, item: City): void {
    this.select(group, this.groups()[group].filter(city => city.id !== item.id));
  }

  async generateReport(): Promise<void> {
    if (!this.valid() || this.exporting() || !this.chart) return;
    this.exporting.set(true);
    this.error.set('');
    try {
      const { first, second } = this.groups();
      const chartImage = this.chart.snapshot();
      const { downloadReport } = await import('./report');
      downloadReport(first, second, chartImage);
    } catch {
      this.error.set('Не удалось создать отчёт. Повторите попытку.');
    } finally {
      this.exporting.set(false);
    }
  }
}
