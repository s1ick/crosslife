import { Component, Input, Output, EventEmitter } from '@angular/core';
import { City } from '../../models/city.model'; 
import { CommonModule } from '@angular/common';
import { IconComponent } from '../../icon.component';
@Component({
  selector: 'app-tips',
  standalone: true,
  imports: [CommonModule, IconComponent],
  templateUrl: './tips.component.html',
  styleUrls: ['./tips.component.scss'],
})
export class TipsComponent {
  @Input() tips: City[] = []; 
  @Output() removeTagEvent = new EventEmitter<City>();
  removeTag(tag: City): void {
    this.removeTagEvent.emit(tag);
  }
}