import { AfterViewInit, Directive, ElementRef, HostBinding, Input, OnDestroy } from '@angular/core';

@Directive({
  selector: '[appReveal]',
  standalone: true
})
export class RevealDirective implements AfterViewInit, OnDestroy {
  @Input() revealDelay = 0;

  @HostBinding('class.reveal-item') readonly baseClass = true;
  @HostBinding('style.--reveal-delay')
  get delayCss(): string {
    return `${this.revealDelay}ms`;
  }

  private observer?: IntersectionObserver;

  constructor(private el: ElementRef<HTMLElement>) {}

  ngAfterViewInit(): void {
    const node = this.el.nativeElement;
    const reduced =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduced || typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      node.setAttribute('data-visible', 'true');
      return;
    }

    const rect = node.getBoundingClientRect();
    // Elements already in or above the viewport stay visible immediately
    if (rect.top <= window.innerHeight + 60) {
      node.setAttribute('data-visible', 'true');
      return;
    }

    // Only elements genuinely below the fold start hidden and reveal once on scroll
    node.setAttribute('data-visible', 'false');

    this.observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight + 80) {
            node.setAttribute('data-visible', 'true');
            this.observer?.unobserve(node);
          }
        }
      },
      {
        threshold: 0.01,
        rootMargin: '120px 0px 120px 0px'
      }
    );

    this.observer.observe(node);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
