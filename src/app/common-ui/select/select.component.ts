import { Component, Input, Output, EventEmitter, OnChanges, SimpleChanges, signal, computed } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { CdkDragDrop, CdkDrag, CdkDropList, moveItemInArray } from '@angular/cdk/drag-drop';
import { InputComponent } from '../../components/input/input.component';
import { CheckboxComponent } from '../../components/checkbox/checkbox.component';
import { City } from '../../models/city.model';


@Component({
  selector: 'app-select',
  standalone: true,
  imports: [
    FormsModule,
    CommonModule,
    CheckboxComponent,
    MatIconModule,
    CdkDrag,
    CdkDropList,
    InputComponent
  ],
  templateUrl: './select.component.html',
  styleUrls: ['./select.component.scss'],
})
export class SelectComponent implements OnChanges {
  @Input() items: City[] = [];
  @Input() isMultiple = false;
  @Input() selectedItems: City[] = [];
  @Output() selectedItemsChange = new EventEmitter<City[]>();
  @Output() goBackEvent = new EventEmitter<void>();

  readonly searchTerm = signal('');
  private readonly ordered = signal<City[]>([]);
  readonly filteredItems = computed(() => {
    const query = this.searchTerm().trim().toLowerCase();
    return this.ordered().filter(city => city.name.toLowerCase().includes(query));
  });

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['items']) {
      this.ordered.set([...this.items].sort((a, b) => a.name.localeCompare(b.name)));
    }
  }

  isSelected(item: City): boolean {
    return this.selectedItems.some(city => city.id === item.id);
  }

  onItemSelect(item: City, checked: boolean): void {
    const remaining = this.isMultiple
      ? this.selectedItems.filter(city => city.id !== item.id)
      : [];
    this.selectedItemsChange.emit(checked ? [...remaining, item] : remaining);
  }

  goBack(): void {
    this.goBackEvent.emit();
  }

  drop(event: CdkDragDrop<unknown>): void {
    if (event.previousIndex === event.currentIndex) return;
    // The CDK supplies positions in the filtered list. Keep hidden rows in their slots.
    const visible = [...this.filteredItems()];
    const ids = new Set(visible.map(city => city.id));
    moveItemInArray(visible, event.previousIndex, event.currentIndex);
    let next = 0;
    this.ordered.update(rows => rows.map(city => ids.has(city.id) ? visible[next++] : city));
  }
}
