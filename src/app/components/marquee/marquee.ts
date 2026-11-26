import { Component } from '@angular/core';
import { MARQUEE_TITLES } from '../../data/vocestoons.data';

@Component({
  selector: 'app-marquee',
  standalone: true,
  template: `
    <div
      class="marquee-wrapper relative overflow-hidden bg-ink-950 py-4 border-y border-white/10"
      aria-label="Producciones destacadas"
    >
      <div class="marquee-track flex items-center gap-8 text-sm font-semibold tracking-wide text-gray-300">
        @for (title of titles; track title; let i = $index) {
          <span class="flex items-center gap-3 whitespace-nowrap">
            <span
              class="w-2 h-2 rounded-full"
              [class.bg-brand-500]="i % 2 === 0"
              [class.bg-brand-400]="i % 2 === 1"
            ></span>
            {{ title }}
          </span>
        }
        @for (title of titles; track 'dup-' + title; let i = $index) {
          <span class="flex items-center gap-3 whitespace-nowrap" aria-hidden="true">
            <span
              class="w-2 h-2 rounded-full"
              [class.bg-brand-500]="i % 2 === 0"
              [class.bg-brand-400]="i % 2 === 1"
            ></span>
            {{ title }}
          </span>
        }
      </div>
    </div>
  `,
})
export class MarqueeComponent {
  readonly titles = MARQUEE_TITLES;
}
