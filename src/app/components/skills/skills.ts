import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { SKILLS, Skill, SKILL_CATEGORIES } from '../../data/skills';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './skills.html',
  styleUrl: './skills.scss'
})
export class SkillsComponent {
  skills = SKILLS;
  selected: Skill | null = SKILLS[0] || null; // default to first skill (SQL) for immediate visual richness
  categories = ['All', 'Database', 'Programming', 'Web', 'Tools', 'Core CS'];
  activeCategory = 'All';
  categoryMap = SKILL_CATEGORIES;

  get filteredSkills(): Skill[] {
    if (this.activeCategory === 'All') return this.skills;
    return this.skills.filter(s => s.category.toLowerCase() === this.activeCategory.toLowerCase());
  }

  pick(s: Skill): void {
    this.selected = s;
  }

  filterBy(cat: string): void {
    this.activeCategory = cat;
    const match = this.filteredSkills[0];
    if (match) this.selected = match;
  }
}
