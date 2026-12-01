import { CommonModule } from '@angular/common';
import { Component, HostListener } from '@angular/core';
import { PROJECTS, Project } from '../../data/projects';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './projects.html',
  styleUrl: './projects.scss'
})
export class ProjectsComponent {
  projects = PROJECTS;
  selected: Project | null = null;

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
