import { applicationConfig } from '@storybook/angular-vite';
import { provideRouter, withDisabledInitialNavigation } from '@angular/router';
import type { Meta, StoryObj } from '@storybook/angular-vite';
import { ListComponent } from './list.component';

const meta: Meta<ListComponent> = {
  title: 'Components/List',
  component: ListComponent,
  decorators: [
    applicationConfig({ providers: [provideRouter([{ path: '**', children: [] }], withDisabledInitialNavigation())] }),
  ],
  tags: ['autodocs'], // Добавляем автоматическую документацию
};

export default meta;
type Story = StoryObj<ListComponent>;

// Моковые данные для списка
const mockMenuItems = [
  { id: 1, route: '/dashboard', labelRoute: 'Главная', icon: 'home' },
  { id: 2, route: '/regions', labelRoute: 'Регионы', icon: 'location_city' },
  { id: 3, route: '/settings', labelRoute: 'Настройки', icon: 'settings' },
];

// Базовая история (Default)
export const Default: Story = {
  args: {
    items: mockMenuItems, // Передаем моковые данные
    isExpanded: true, // Список развернут
    activeItem: mockMenuItems[0], // Активный элемент
  },
};

// История для свернутого списка (Collapsed)
export const Collapsed: Story = {
  args: {
    items: mockMenuItems, // Передаем моковые данные
    isExpanded: false, // Список свернут
    activeItem: mockMenuItems[1], // Активный элемент
  },
};

// История для списка с одним элементом
export const SingleItem: Story = {
  args: {
    items: [mockMenuItems[0]], // Только один элемент
    isExpanded: true,
    activeItem: mockMenuItems[0], // Активный элемент
  },
};

// История для списка с большим количеством элементов
export const LongList: Story = {
  args: {
    items: [
      ...mockMenuItems,
      { id: 4, route: '/profile', labelRoute: 'Профиль', icon: 'person' },
      { id: 5, route: '/help', labelRoute: 'Помощь', icon: 'help' },
      { id: 6, route: '/logout', labelRoute: 'Выйти', icon: 'logout' },
    ],
    isExpanded: true,
    activeItem: mockMenuItems[2], // Активный элемент
  },
};

// История для списка с отключенными элементами
export const DisabledItems: Story = {
  args: {
    items: mockMenuItems.map((item) => ({ ...item, disabled: true })), // Все элементы отключены
    isExpanded: true,
    activeItem: null, // Нет активного элемента
  },
};

// История для списка с активным элементом
export const WithActiveItem: Story = {
  args: {
    items: mockMenuItems,
    isExpanded: true,
    activeItem: mockMenuItems[1], // Активный элемент
  },
};