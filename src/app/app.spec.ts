import { TestBed } from '@angular/core/testing';
import { App } from './app';
import { SkillsComponent } from './components/skills/skills';
import { ProjectsComponent } from './components/projects/projects';
import { CertificatesComponent } from './components/certificates/certificates';
import { EventsComponent } from './components/events/events';
import { NavbarComponent } from './components/navbar/navbar';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render title and all portfolio sections', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('h1')?.textContent).toContain('GOWSIKKUMAR');
    expect(compiled.querySelector('#home')).toBeTruthy();
    expect(compiled.querySelector('#about')?.textContent).toContain('B.E. Computer Science and Engineering');
    expect(compiled.querySelector('#skills')).toBeTruthy();
    expect(compiled.querySelector('#experience')?.textContent).toContain('Synovers');
    expect(compiled.querySelector('#projects')?.textContent).toContain('College Academic Portal');
    expect(compiled.querySelector('#certificates')?.textContent).toContain('MySQL: Querying Data');
    expect(compiled.querySelector('#events')?.textContent).toContain('SQL Engineering');
    expect(compiled.querySelector('#contact')?.textContent).toContain('gowsikkumarmms@gmail.com');
  });

  it('should filter and select skills interactively', () => {
    const fixture = TestBed.createComponent(SkillsComponent);
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;

    const tabs = Array.from(el.querySelectorAll('.cat-tab, .pill-tab')) as HTMLButtonElement[];
    const dbTab = tabs.find((b) => b.textContent?.trim() === 'Database');
    dbTab?.click();
    fixture.detectChanges();

    const nodes = Array.from(el.querySelectorAll('.node')) as HTMLButtonElement[];
    expect(nodes.length).toBe(4);

    const pgNode = nodes.find((n) => n.textContent?.includes('PostgreSQL'));
    pgNode?.click();
    fixture.detectChanges();

    expect(el.querySelector('.detail-card')?.textContent).toContain('Advanced relational database systems');
  });

  it('should open and close project modal', () => {
    const fixture = TestBed.createComponent(ProjectsComponent);
    fixture.detectChanges();
    const card = fixture.nativeElement.querySelector('.project-card') as HTMLButtonElement;
    card.click();
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('.modal')).toBeTruthy();
    expect(fixture.nativeElement.querySelector('.modal')?.textContent).toContain('Role-Based Access Control');

    const closeBtn = fixture.nativeElement.querySelector('.close') as HTMLButtonElement;
    closeBtn.click();
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.modal')).toBeFalsy();
  });

  it('should filter certificates and open/close certificate preview modal', () => {
    const fixture = TestBed.createComponent(CertificatesComponent);
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;

    const filterBtns = Array.from(el.querySelectorAll('.filters button')) as HTMLButtonElement[];
    const cloudBtn = filterBtns.find((b) => b.textContent?.trim() === 'Cloud');
    cloudBtn?.click();
    fixture.detectChanges();

    const cards = el.querySelectorAll('.cert-card');
    expect(cards.length).toBe(1);

    (cards[0] as HTMLButtonElement).click();
    fixture.detectChanges();

    const modal = el.querySelector('.cert-modal') as HTMLElement;
    expect(modal).toBeTruthy();
    expect(modal.textContent).toContain('NPTEL / IIT Kharagpur');
    expect(modal.querySelector('iframe')).toBeTruthy();

    (modal.querySelector('.close') as HTMLButtonElement).click();
    fixture.detectChanges();
    expect(el.querySelector('.cert-modal')).toBeFalsy();
  });

  it('should open and close technical event modal', () => {
    const fixture = TestBed.createComponent(EventsComponent);
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;

    const card = el.querySelector('.event-card') as HTMLButtonElement;
    card.click();
    fixture.detectChanges();

    const modal = el.querySelector('.event-modal') as HTMLElement;
    expect(modal).toBeTruthy();
    expect(modal.textContent).toContain('Curriculum & Topics');

    (modal.querySelector('.close') as HTMLButtonElement).click();
    fixture.detectChanges();
    expect(el.querySelector('.event-modal')).toBeFalsy();
  });

  it('should toggle mobile navigation menu', () => {
    const fixture = TestBed.createComponent(NavbarComponent);
    fixture.detectChanges();
    const menuBtn = fixture.nativeElement.querySelector('.menu') as HTMLButtonElement;
    menuBtn.click();
    fixture.detectChanges();

    expect(fixture.componentInstance.open).toBe(true);
    expect(fixture.nativeElement.querySelector('.links.open')).toBeTruthy();
  });
});
