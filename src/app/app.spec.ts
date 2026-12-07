import { TestBed } from '@angular/core/testing';
import { App } from './app';
import { SkillsComponent } from './components/skills/skills';
import { ProjectsComponent } from './components/projects/projects';
import { CertificatesComponent } from './components/certificates/certificates';
import { EventsComponent } from './components/events/events';
import { NavbarComponent } from './components/navbar/navbar';
import { LoaderComponent } from './components/loader/loader';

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
    const resumeLink = compiled.querySelector('#home a[download]') as HTMLAnchorElement | null;
    expect(resumeLink?.getAttribute('href')).toBe('assets/resume/Resume.pdf');
    const profileImg = compiled.querySelector('#home img.hero-profile') as HTMLImageElement | null;
    expect(profileImg?.getAttribute('src')).toBe('assets/images/profile.png');
    expect(compiled.querySelector('#about')?.textContent).toContain('B.E. Computer Science and Engineering');
    expect(compiled.querySelector('#skills')).toBeTruthy();
    expect(compiled.querySelector('#experience')?.textContent).toContain('Synovers');
    expect(compiled.querySelector('#projects')?.textContent).toContain('EduVault');
    expect(compiled.querySelector('#projects')?.textContent).toContain('College Academic Portal');
    expect(compiled.querySelector('#certificates')?.textContent).toContain('MySQL: Querying Data');
    expect(compiled.querySelector('#events')?.textContent).toContain('SQL Engineering');
    expect(compiled.querySelector('#contact')?.textContent).toContain('gowsikkumarmms@gmail.com');
    const hiddenCards = compiled.querySelectorAll('.reveal-item[data-visible="false"]');
    expect(hiddenCards.length).toBe(0);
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

  it('should open and close project modals for EduVault and College Academic Portal', () => {
    const fixture = TestBed.createComponent(ProjectsComponent);
    fixture.detectChanges();
    const cards = Array.from(fixture.nativeElement.querySelectorAll('.project-card')) as HTMLButtonElement[];
    expect(cards.length).toBe(2);

    // First card: EduVault flagship modal
    cards[0].click();
    fixture.detectChanges();
    const eduModal = fixture.nativeElement.querySelector('.modal') as HTMLElement;
    expect(eduModal).toBeTruthy();
    expect(eduModal.textContent).toContain('EduVault');
    expect(eduModal.textContent).toContain('Admin Module (37 Modules)');
    expect(eduModal.textContent).toContain('QR Academic Passport');

    (eduModal.querySelector('.close') as HTMLButtonElement).click();
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.modal')).toBeFalsy();

    // Second card: College Academic Portal modal
    cards[1].click();
    fixture.detectChanges();
    const portalModal = fixture.nativeElement.querySelector('.modal') as HTMLElement;
    expect(portalModal).toBeTruthy();
    expect(portalModal.textContent).toContain('Role-Based Access Control');

    (portalModal.querySelector('.close') as HTMLButtonElement).click();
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

  it('should render stickman push-reveal loader and dismiss on skip', () => {
    const fixture = TestBed.createComponent(LoaderComponent);
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;

    expect(el.querySelector('.loader-overlay')).toBeTruthy();
    expect(el.querySelector('.stickman-svg')).toBeTruthy();
    expect(el.querySelector('.push-curtain')).toBeTruthy();

    (el.querySelector('.skip-btn') as HTMLButtonElement).click();
    fixture.detectChanges();
    expect(el.querySelector('.loader-overlay')).toBeFalsy();
  });
});
