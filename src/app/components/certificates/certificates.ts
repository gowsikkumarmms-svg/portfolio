import { CommonModule } from '@angular/common';
import { Component, HostListener } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { CERTIFICATIONS, Certification } from '../../data/certifications';
import { RevealDirective } from '../../directives/reveal.directive';

@Component({
  selector: 'app-certificates',
  standalone: true,
  imports: [CommonModule, RevealDirective],
  templateUrl: './certificates.html',
  styleUrl: './certificates.scss'
})
export class CertificatesComponent {
  certificates = CERTIFICATIONS;
  categories = ['All', 'Database', 'Cloud', 'Development', 'Version Control', 'Hackathon'];
  filter = 'All';
  selected: Certification | null = null;

  constructor(private sanitizer: DomSanitizer) {}

  get filtered(): Certification[] {
    return this.filter === 'All'
      ? this.certificates
      : this.certificates.filter((c) => c.category === this.filter);
  }

  previewUrl(cert: Certification): SafeResourceUrl {
    return this.sanitizer.bypassSecurityTrustResourceUrl(cert.certificatePath);
  }

  open(cert: Certification): void {
    this.selected = cert;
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
