import { CommonModule } from '@angular/common'; import { Component } from '@angular/core'; import { PROJECTS, Project } from '../../data/projects'; @Component({selector:'app-projects',standalone:true,imports:[CommonModule],templateUrl:'./projects.html',styleUrl:'./projects.scss'}) export class ProjectsComponent{projects=PROJECTS;selected:Project|null=null;close(){this.selected=null}}

