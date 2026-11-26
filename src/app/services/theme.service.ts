import { DOCUMENT } from '@angular/common';
import { Injectable, inject, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly doc = inject(DOCUMENT);
  readonly isDark = signal<boolean>(false);

  constructor() {
    const root = this.doc.documentElement;
    this.isDark.set(root.classList.contains('dark'));
    this.syncMetaTheme();

    const win = this.doc.defaultView;
    if (win?.matchMedia) {
      win.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
        let saved: string | null = null;
        try {
          saved = localStorage.getItem('theme');
        } catch {
          // ignore storage access issues
        }
        if (!saved) {
          root.classList.toggle('dark', e.matches);
          this.isDark.set(e.matches);
          this.syncMetaTheme();
        }
      });
    }
  }

  toggle(): void {
    const root = this.doc.documentElement;
    root.classList.add('theme-switching');
    const dark = root.classList.toggle('dark');
    this.isDark.set(dark);
    try {
      localStorage.setItem('theme', dark ? 'dark' : 'light');
    } catch {
      // ignore storage access issues
    }
    this.syncMetaTheme();
    setTimeout(() => root.classList.remove('theme-switching'), 450);
  }

  private syncMetaTheme(): void {
    const metaTheme = this.doc.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', this.isDark() ? '#14111c' : '#ec1d8d');
    }
  }
}
