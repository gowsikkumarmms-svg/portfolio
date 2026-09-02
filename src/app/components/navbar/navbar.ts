import { CommonModule } from '@angular/common'; import { Component, HostListener } from '@angular/core';
@Component({selector:'app-navbar',standalone:true,imports:[CommonModule],templateUrl:'./navbar.html',styleUrl:'./navbar.scss'})
export class NavbarComponent { open=false; active='home'; items=[['home','HOME'],['about','ABOUT'],['skills','SKILLS'],['experience','EXPERIENCE'],['projects','PROJECTS'],['certificates','CERTIFICATES'],['career','CAREER'],['contact','CONTACT']];
 navigate(id:string){document.getElementById(id)?.scrollIntoView({behavior:'smooth'});this.open=false;this.active=id;}
 @HostListener('window:scroll') onScroll(){for(const [id] of this.items){const el=document.getElementById(id);if(el&&window.scrollY>=el.offsetTop-180)this.active=id;}}
}

