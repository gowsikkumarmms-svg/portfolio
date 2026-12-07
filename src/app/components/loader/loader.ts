import { Component, OnDestroy, OnInit, signal } from '@angular/core';

@Component({
  selector: 'app-loader',
  standalone: true,
  templateUrl: './loader.html',
  styleUrl: './loader.scss'
})
export class LoaderComponent implements OnInit, OnDestroy {
  visible = signal(true);
  reducedMotion = signal(false);
  private finishTimer?: ReturnType<typeof setTimeout>;

  ngOnInit(): void {
    const prefersReduced =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      this.reducedMotion.set(true);
      this.finishTimer = setTimeout(() => this.visible.set(false), 180);
      return;
    }

    this.finishTimer = setTimeout(() => {
      this.visible.set(false);
    }, 2150);
  }

  skip(): void {
    if (this.finishTimer !== undefined) {
      clearTimeout(this.finishTimer);
      this.finishTimer = undefined;
    }
    this.visible.set(false);
  }

  ngOnDestroy(): void {
    if (this.finishTimer !== undefined) {
      clearTimeout(this.finishTimer);
    }
  }
}
