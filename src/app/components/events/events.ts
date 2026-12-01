import { CommonModule } from '@angular/common';
import { Component, HostListener } from '@angular/core';
import { TECHNICAL_EVENTS, TechnicalEvent } from '../../data/events';

@Component({
  selector: 'app-events',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './events.html',
  styleUrl: './events.scss'
})
export class EventsComponent {
  events = TECHNICAL_EVENTS;
  selected: TechnicalEvent | null = null;

  open(event: TechnicalEvent): void {
    this.selected = event;
  }

  close(): void {
    this.selected = null;
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.selected) {
      this.close();
    }
  }
}
