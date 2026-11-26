import { Component } from '@angular/core';
import { PROCESS_STEPS } from '../../data/vocestoons.data';

@Component({
  selector: 'app-how-it-works',
  standalone: true,
  template: `
    <section id="como-funciona" class="relative py-24 lg:py-32 px-5 sm:px-6 bg-[#faf8fa]">
      <div class="max-w-7xl mx-auto">
        <div class="max-w-2xl mx-auto text-center mb-16 reveal">
          <span class="inline-block text-xs font-bold uppercase tracking-[0.18em] text-brand-500 mb-3">
            Nuestro proceso
          </span>
          <h2 class="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-ink-900 tracking-tight">
            ¿Cómo <span class="text-gradient">funciona?</span>
          </h2>
          <p class="mt-4 text-base sm:text-lg text-ink-500">
            Un flujo claro, ágil y pensado para los tiempos reales de producción de un estudio de animación.
          </p>
        </div>

        <div class="relative grid grid-cols-1 md:grid-cols-3 gap-7 lg:gap-8">
          <!-- Línea conectora desktop -->
          <div
            aria-hidden="true"
            class="hidden md:block absolute top-[4.25rem] left-[16%] right-[16%] h-[2px] bg-gradient-to-r from-brand-200 via-brand-400 to-brand-200 opacity-70"
          ></div>

          @for (step of steps; track step.number) {
            <div
              class="studio-card reveal relative bg-white rounded-3xl border border-gray-200/80 p-8 text-left"
              [class.reveal-delay-1]="step.delayClass === 'reveal-delay-1'"
              [class.reveal-delay-2]="step.delayClass === 'reveal-delay-2'"
              [class.reveal-delay-3]="step.delayClass === 'reveal-delay-3'"
            >
              <div class="flex items-center justify-between mb-7">
                <span
                  class="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-brand-500 text-white font-display text-xl font-extrabold shadow-md shadow-brand-500/25"
                >
                  {{ step.number }}
                </span>
                <div class="w-16 h-16 rounded-2xl bg-brand-50/80 flex items-center justify-center">
                  @switch (step.icon) {
                    @case ('contact') {
                      <svg class="w-9 h-9" viewBox="0 0 48 48" fill="none">
                        <rect
                          x="6"
                          y="11"
                          width="36"
                          height="26"
                          rx="6"
                          fill="#fce7f3"
                          stroke="#ec1d8d"
                          stroke-width="2.2"
                        />
                        <path
                          d="M9 15l15 11 15-11"
                          stroke="#16131d"
                          stroke-width="2.2"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                        />
                        <circle cx="38" cy="12" r="5" fill="#ec1d8d" />
                      </svg>
                    }
                    @case ('start') {
                      <svg class="w-9 h-9" viewBox="0 0 48 48" fill="none">
                        <circle cx="24" cy="24" r="18" fill="#fce7f3" />
                        <path
                          d="M12 24h4l3-9 5 18 4-13 3 4h5"
                          stroke="#ec1d8d"
                          stroke-width="2.6"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                        />
                        <circle cx="36" cy="24" r="2.5" fill="#16131d" />
                      </svg>
                    }
                    @case ('deliver') {
                      <svg class="w-9 h-9" viewBox="0 0 48 48" fill="none">
                        <rect
                          x="17"
                          y="8"
                          width="14"
                          height="21"
                          rx="7"
                          fill="#fce7f3"
                          stroke="#16131d"
                          stroke-width="2.2"
                        />
                        <path
                          d="M12 23a12 12 0 0 0 24 0"
                          stroke="#ec1d8d"
                          stroke-width="2.4"
                          stroke-linecap="round"
                        />
                        <path
                          d="M24 35v6M18 41h12"
                          stroke="#16131d"
                          stroke-width="2.2"
                          stroke-linecap="round"
                        />
                      </svg>
                    }
                  }
                </div>
              </div>
              <h3 class="font-display text-2xl font-bold text-ink-900 mb-3">{{ step.title }}</h3>
              <p class="text-ink-700 leading-relaxed">{{ step.description }}</p>
            </div>
          }
        </div>
      </div>
    </section>
  `,
})
export class HowItWorksComponent {
  readonly steps = PROCESS_STEPS;
}
