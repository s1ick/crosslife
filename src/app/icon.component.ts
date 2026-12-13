import { Component, Input } from '@angular/core';

// The application and Storybook share these small outlines, without a remote icon font.
const paths: Record<string, string> = {
  home: 'M3 11 12 3 21 11V21H15V14H9V21H3Z',
  location_city: 'M3 21V8H10V21M10 4H21V21H3M14 8H17M14 12H17M14 16H17M6 12H7M6 16H7',
  menu: 'M3 6H21M3 12H21M3 18H21',
  close: 'M5 5L19 19M19 5L5 19',
  check: 'M3 12L9 18L21 5',
  search: 'M17 10a7 7 0 1 1-14 0a7 7 0 1 1 14 0M15 15L21 21',
  error_outline: 'M22 12a10 10 0 1 1-20 0a10 10 0 1 1 20 0M12 7V13M12 17V17.1',
  email: 'M2 5H22V19H2ZM2 5L12 13L22 5',
  lock: 'M5 10H19V21H5ZM8 10V6a4 4 0 1 1 8 0V10',
  numbers: 'M9 3L6 21M18 3L15 21M3 9H21M3 15H21',
  edit: 'M4 20L5 15L17 3L21 7L9 19Z',
  send: 'M2 3L22 12L2 21L5 12ZM5 12H14',
  person: 'M16 7a4 4 0 1 1-8 0a4 4 0 1 1 8 0M4 21a8 7 0 0 1 16 0',
  settings: 'M3 7H8M13 7H21M3 17H13M18 17H21M8 4H13V10H8ZM13 14H18V20H13Z',
};

@Component({
  selector: 'app-icon',
  standalone: true,
  host: { 'aria-hidden': 'true' },
  styles: [':host { display:inline-flex; width:1em; height:1em; font-size:22px; flex-shrink:0; }'],
  template: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
    stroke-linejoin="round" stroke-linecap="round">
    <path [attr.d]="path"/>
  </svg>`,
})
export class IconComponent {
  @Input() name = '';
  get path(): string { return paths[this.name] ?? paths['error_outline']; }
}
