import { CommonModule } from '@angular/common';
import { Component, HostListener } from '@angular/core';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss'
})
export class NavbarComponent {
  open = false;
  active = 'home';
  items = [
    ['home', 'HOME'],
    ['about', 'ABOUT'],
    ['skills', 'SKILLS'],
    ['experience', 'EXPERIENCE'],
    ['projects', 'PROJECTS'],
    ['certificates', 'CERTIFICATES'],
    ['events', 'EVENTS'],
    ['contact', 'CONTACT']
  ];

  moreItems = [
    ['experience', 'Experience'],
    ['certificates', 'Certificates'],
    ['events', 'Events']
  ];

  get isMoreActive(): boolean {
    return this.active === 'experience' || this.active === 'certificates' || this.active === 'events';
  }

  get activeLabel(): string {
    return this.items.find(([id]) => id === this.active)?.[1] || 'HOME';
  }

  navigate(id: string): void {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    this.open = false;
    this.active = id;
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.open = false;
  }

  @HostListener('window:scroll')
  onScroll(): void {
    const scrollPos = window.scrollY + 180;
    for (const [id] of this.items) {
      const el = document.getElementById(id);
      if (el && scrollPos >= el.offsetTop) {
        this.active = id;
      }
    }
  }
}
