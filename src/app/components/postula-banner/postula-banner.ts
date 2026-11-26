import { Component, inject } from '@angular/core';
import { ContactModeService } from '../../services/contact-mode.service';

@Component({
  selector: 'app-postula-banner',
  standalone: true,
  template: `
    <section id="postula" class="relative overflow-hidden py-24 sm:py-28 px-5 sm:px-6 bg-ink-950">
      <img
        src="/img/studio-record.webp"
        alt=""
        aria-hidden="true"
        class="absolute inset-0 w-full h-full object-cover object-center opacity-50"
        loading="lazy"
      />
      <div
        aria-hidden="true"
        class="absolute inset-0 bg-gradient-to-r from-ink-950/92 via-ink-950/75 to-brand-700/55"
      ></div>

      <div class="relative max-w-4xl mx-auto text-center reveal">
        <span
          class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-brand-200 text-xs font-bold uppercase tracking-widest mb-5"
        >
          <span class="w-2 h-2 rounded-full bg-brand-400 animate-pulse"></span>
          Casting permanente de talento
        </span>
        <h2
          class="font-display text-white text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold leading-tight tracking-tight mb-5"
        >
          ¿Quieres ser parte de VocesToons como
          <span class="text-gradient text-gradient-light">actor o actriz de voz?</span>
        </h2>
        <p class="text-gray-200 text-base sm:text-lg max-w-2xl mx-auto mb-9 leading-relaxed">
          Siempre estamos descubriendo nuevas voces expresivas de Chile y toda Hispanoamérica para nuestros
          próximos proyectos animados.
        </p>
        <a
          href="#contacto"
          (click)="selectPostulaMode()"
          class="btn-shine inline-flex items-center gap-2.5 bg-brand-500 hover:bg-brand-600 text-white text-base sm:text-lg font-bold px-8 py-4 rounded-full shadow-xl shadow-brand-500/35 hover:-translate-y-0.5 transition-all duration-200"
        >
          Postula aquí
          <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.4">
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"
            />
          </svg>
        </a>
      </div>
    </section>
  `,
})
export class PostulaBannerComponent {
  private readonly contactMode = inject(ContactModeService);

  selectPostulaMode(): void {
    this.contactMode.setMode('postula');
  }
}
