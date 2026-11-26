import { Component } from '@angular/core';
import { SERVICES } from '../../data/vocestoons.data';

@Component({
  selector: 'app-services',
  standalone: true,
  template: `
    <section
      id="servicios"
      class="relative py-24 lg:py-32 px-5 sm:px-6 bg-gradient-to-b from-brand-50/75 via-brand-50/30 to-white border-t border-brand-100/60"
    >
      <div class="max-w-7xl mx-auto">
        <div class="max-w-2xl mx-auto text-center mb-16 reveal">
          <span class="inline-block text-xs font-bold uppercase tracking-[0.18em] text-brand-500 mb-3">
            Nuestros servicios
          </span>
          <h2 class="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-ink-900 tracking-tight">
            ¿Qué podemos hacer <span class="text-gradient">por ti?</span>
          </h2>
          <p class="mt-4 text-base sm:text-lg text-ink-500">
            Acompañamos tu producción animada desde la búsqueda del elenco ideal hasta la entrega final lista
            para mezcla.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-7 lg:gap-8">
          @for (service of services; track service.number) {
            <article
              class="studio-card reveal group bg-white rounded-3xl border border-gray-200/80 hover:border-brand-300 p-8 sm:p-9 text-left flex flex-col justify-between"
              [class.reveal-delay-1]="service.delayClass === 'reveal-delay-1'"
              [class.reveal-delay-2]="service.delayClass === 'reveal-delay-2'"
              [class.reveal-delay-3]="service.delayClass === 'reveal-delay-3'"
            >
              <div>
                <div class="flex items-center justify-between mb-6">
                  <div
                    class="w-14 h-14 rounded-2xl bg-brand-50 group-hover:bg-brand-500 text-brand-500 group-hover:text-white flex items-center justify-center ring-1 ring-brand-100 transition-colors duration-300"
                  >
                    @switch (service.icon) {
                      @case ('casting') {
                        <svg class="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.9">
                          <path
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            d="M18 18.72a9.094 9.094 0 0 0 3.741-.479 3 3 0 0 0-4.682-2.72m.94 3.198.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0 1 12 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 0 1 6 18.719m12 0a5.971 5.971 0 0 0-.941-3.197m0 0A5.995 5.995 0 0 0 12 12.75a5.995 5.995 0 0 0-5.058 2.772m0 0a3 3 0 0 0-4.681 2.72 8.986 8.986 0 0 0 3.74.477m.94-3.197a5.971 5.971 0 0 0-.94 3.197M15 6.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm6 3a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Zm-13.5 0a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Z"
                          />
                        </svg>
                      }
                      @case ('direction') {
                        <svg class="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.9">
                          <path
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            d="M12 18.75a6 6 0 0 0 6-6v-1.5m-6 7.5a6 6 0 0 1-6-6v-1.5m6 7.5v3.75m-3.75 0h7.5M12 15.75a3 3 0 0 1-3-3V4.5a3 3 0 1 1 6 0v8.25a3 3 0 0 1-3 3Z"
                          />
                        </svg>
                      }
                      @case ('production') {
                        <svg class="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.9">
                          <path
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            d="M10.5 6h9.75M10.5 6a1.5 1.5 0 1 1-3 0m3 0a1.5 1.5 0 1 0-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m-9.75 0h9.75"
                          />
                        </svg>
                      }
                    }
                  </div>
                  <span
                    class="font-display text-3xl font-extrabold text-gray-100 group-hover:text-brand-100 transition"
                    >{{ service.number }}</span
                  >
                </div>
                <h3 class="font-display text-2xl font-bold text-ink-900 mb-3">{{ service.title }}</h3>
                <p class="text-ink-700 leading-relaxed">{{ service.description }}</p>
              </div>
              <div class="mt-6 pt-5 border-t border-gray-100 flex flex-wrap gap-2">
                @for (tag of service.tags; track tag) {
                  <span class="px-2.5 py-1 rounded-lg bg-[#faf8fa] text-xs font-semibold text-ink-700">
                    {{ tag }}
                  </span>
                }
              </div>
            </article>
          }
        </div>
      </div>
    </section>
  `,
})
export class ServicesComponent {
  readonly services = SERVICES;
}
