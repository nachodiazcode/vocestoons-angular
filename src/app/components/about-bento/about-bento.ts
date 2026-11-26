import { Component } from '@angular/core';

@Component({
  selector: 'app-about-bento',
  standalone: true,
  template: `
    <section id="quienes-somos" class="relative py-24 lg:py-32 px-5 sm:px-6 bg-white">
      <div class="max-w-7xl mx-auto">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          <!-- Bento Principal -->
          <div
            class="lg:col-span-7 reveal rounded-[2rem] bg-[#faf8fa] border border-gray-200/75 p-8 sm:p-11 flex flex-col justify-between"
          >
            <div>
              <span class="inline-block text-xs font-bold uppercase tracking-[0.18em] text-brand-500 mb-3">
                Quiénes somos
              </span>
              <h2
                class="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-ink-900 tracking-tight leading-tight mb-6"
              >
                Especialistas en darle <span class="text-gradient">alma vocal</span> a la animación
              </h2>
              <p class="text-lg sm:text-xl leading-relaxed text-ink-700">
                Somos una empresa de voice acting con
                <span class="text-brand-500 font-bold">13 años de experiencia</span>
                en la industria de la animación. Contamos con
                <strong class="font-bold text-ink-900">actores profesionales</strong>
                de distintos países de
                <strong class="font-bold text-ink-900">habla hispana</strong>, como Chile, México,
                Argentina, entre otros.
              </p>
            </div>

            <!-- Cobertura de talento -->
            <div class="mt-8 pt-6 border-t border-gray-200/80 flex flex-wrap items-center gap-2.5">
              <span class="text-xs font-bold uppercase tracking-wider text-ink-500 mr-1"
                >Elenco en español:</span
              >
              <span
                class="px-3.5 py-1.5 rounded-full bg-white border border-gray-200 text-xs font-semibold text-ink-800"
                >Chile</span
              >
              <span
                class="px-3.5 py-1.5 rounded-full bg-white border border-gray-200 text-xs font-semibold text-ink-800"
                >México</span
              >
              <span
                class="px-3.5 py-1.5 rounded-full bg-white border border-gray-200 text-xs font-semibold text-ink-800"
                >Argentina</span
              >
              <span
                class="px-3.5 py-1.5 rounded-full bg-brand-50 border border-brand-200 text-xs font-semibold text-brand-600"
                >+ Toda Hispanoamérica</span
              >
            </div>
          </div>

          <!-- Columna Bento Derecha: Cifras + Tarjeta Destacada -->
          <div class="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-5">
            <!-- Años de trayectoria -->
            <div
              class="reveal reveal-delay-1 rounded-3xl bg-brand-500 text-white p-7 flex flex-col justify-between shadow-lg shadow-brand-500/20"
            >
              <div class="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center mb-5">
                <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.2">
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                  />
                </svg>
              </div>
              <div>
                <p class="font-display text-5xl font-extrabold leading-none">
                  <span class="counter" data-target="13">13</span>+
                </p>
                <p class="mt-2 text-sm font-bold text-white">Años de experiencia</p>
                <p class="mt-0.5 text-xs text-brand-100">En series y películas animadas</p>
              </div>
            </div>

            <!-- Producción integral -->
            <div class="reveal reveal-delay-2 rounded-3xl bg-ink-950 text-white p-7 flex flex-col justify-between">
              <div class="w-10 h-10 rounded-xl bg-white/10 text-brand-400 flex items-center justify-center mb-5">
                <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.2">
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M12 18.75a6 6 0 0 0 6-6v-1.5m-6 7.5a6 6 0 0 1-6-6v-1.5m6 7.5v3.75m-3.75 0h7.5M12 15.75a3 3 0 0 1-3-3V4.5a3 3 0 1 1 6 0v8.25a3 3 0 0 1-3 3Z"
                  />
                </svg>
              </div>
              <div>
                <p class="font-display text-4xl font-extrabold leading-none text-brand-400">360°</p>
                <p class="mt-2 text-sm font-bold text-white">Llave en mano</p>
                <p class="mt-0.5 text-xs text-gray-400">Casting, dirección y producción</p>
              </div>
            </div>

            <!-- Tarjeta ancha inferior -->
            <div
              class="sm:col-span-2 reveal reveal-delay-3 rounded-3xl bg-gradient-to-br from-brand-50 via-white to-white border border-brand-100 p-7 flex items-center gap-5"
            >
              <div
                class="w-14 h-14 rounded-2xl bg-brand-500/10 text-brand-500 flex items-center justify-center shrink-0"
              >
                <svg class="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.9">
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M12 21a9.004 9.004 0 0 0 8.716-6.747M12 21a9.004 9.004 0 0 1-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 0 1 7.843 4.582M12 3a8.997 8.997 0 0 0-7.843 4.582m15.686 0A11.953 11.953 0 0 1 12 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0 1 21 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0 1 12 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 0 1 3 12c0-1.605.42-3.113 1.157-4.418"
                  />
                </svg>
              </div>
              <div class="text-left">
                <p class="font-display text-lg font-bold text-ink-900">Grabación presencial y remota</p>
                <p class="text-sm text-ink-500 mt-0.5 leading-relaxed">
                  Sesiones grupales en estudio o dirigidas en vivo a distancia para estudios de todo el mundo.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class AboutBentoComponent {}
