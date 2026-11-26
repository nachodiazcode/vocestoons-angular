import { Component } from '@angular/core';
import { BOOTH_HIGHLIGHTS } from '../../data/vocestoons.data';

@Component({
  selector: 'app-studio-booth',
  standalone: true,
  template: `
    <section
      id="que-obtendras"
      class="relative overflow-hidden py-24 lg:py-32 px-5 sm:px-6 bg-ink-950 text-white"
    >
      <!-- Grilla y luces de cabina -->
      <div aria-hidden="true" class="pointer-events-none absolute inset-0 bg-booth-grid"></div>
      <div
        aria-hidden="true"
        data-parallax="0.14"
        class="pointer-events-none absolute -top-24 left-1/4 w-[480px] h-[480px] rounded-full bg-brand-500/15 blur-3xl"
      ></div>
      <div
        aria-hidden="true"
        data-parallax="-0.1"
        class="pointer-events-none absolute -bottom-24 right-1/4 w-[420px] h-[420px] rounded-full bg-fuchsia-600/15 blur-3xl"
      ></div>

      <div class="relative max-w-7xl mx-auto">
        <div class="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 reveal">
          <div class="max-w-2xl text-left">
            <span
              class="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/10 text-brand-300 text-xs font-bold uppercase tracking-[0.16em] mb-4"
            >
              <span class="w-2 h-2 rounded-full bg-brand-500 animate-pulse"></span>
              En cabina · On Air
            </span>
            <h2 class="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
              ¿Qué <span class="text-gradient text-gradient-light">obtendrás?</span>
            </h2>
          </div>
          <p class="text-gray-300 text-base sm:text-lg max-w-md leading-relaxed text-left">
            Cuidamos cada detalle técnico y artístico para que cada personaje cobre personalidad y verdad en
            pantalla.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-7 lg:gap-8">
          @for (item of highlights; track item.title) {
            <article
              class="booth-card reveal group bg-white/[0.04] backdrop-blur-sm rounded-3xl border border-white/10 overflow-hidden flex flex-col"
              [class.reveal-delay-1]="item.delayClass === 'reveal-delay-1'"
              [class.reveal-delay-2]="item.delayClass === 'reveal-delay-2'"
              [class.reveal-delay-3]="item.delayClass === 'reveal-delay-3'"
            >
              <div class="relative aspect-[4/3] overflow-hidden bg-black">
                <img
                  [src]="item.img"
                  [alt]="item.alt"
                  class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  [class.object-top]="item.objectPosition === 'top'"
                  loading="lazy"
                />
                <div
                  class="absolute inset-0 bg-gradient-to-t from-ink-950/90 via-ink-950/20 to-transparent"
                ></div>
                <span
                  class="absolute bottom-4 left-4 px-3 py-1 rounded-full bg-brand-500 text-white text-xs font-bold shadow-md"
                >
                  {{ item.badge }}
                </span>
              </div>
              <div class="p-7 text-left flex-1">
                <h3 class="font-display text-xl font-bold text-white group-hover:text-brand-300 transition mb-3">
                  {{ item.title }}
                </h3>
                <p class="text-gray-300 text-[0.95rem] leading-relaxed">
                  {{ item.description }}
                </p>
              </div>
            </article>
          }
        </div>
      </div>
    </section>
  `,
})
export class StudioBoothComponent {
  readonly highlights = BOOTH_HIGHLIGHTS;
}
