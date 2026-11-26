import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-gracias',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div
      class="thanks-page min-h-screen bg-[#faf8fa] text-ink-900 flex items-center justify-center p-6 bg-studio-dots"
    >
      <main
        class="max-w-lg w-full bg-white rounded-3xl border border-gray-200/80 shadow-xl shadow-black/5 p-8 sm:p-11 text-center"
      >
        <a routerLink="/" class="inline-block mb-6">
          <img
            src="/img/logo-oscuro.png"
            alt="VocesToons"
            class="site-logo logo-light h-8 w-auto mx-auto"
          />
          <img
            src="/img/logo-blanco.png"
            alt="VocesToons"
            class="site-logo logo-dark h-8 w-auto mx-auto"
          />
        </a>

        <div
          class="w-16 h-16 mx-auto mb-6 rounded-2xl bg-brand-50 text-brand-500 flex items-center justify-center ring-1 ring-brand-200"
        >
          <svg class="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.2">
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
            />
          </svg>
        </div>

        <h1 class="font-display text-3xl sm:text-4xl font-extrabold tracking-tight mb-3 text-ink-900">
          ¡Gracias por tu <span class="text-brand-500">mensaje!</span>
        </h1>
        <p class="text-ink-500 text-base leading-relaxed mb-8">
          Recibimos tus datos correctamente. Muy pronto nuestro equipo se pondrá en contacto contigo para
          darle voz a tu proyecto.
        </p>

        <a
          routerLink="/"
          class="btn-shine inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-brand-500 hover:bg-brand-600 text-white font-semibold rounded-full shadow-lg shadow-brand-500/25 transition"
        >
          Volver al inicio
        </a>
      </main>
    </div>
  `,
})
export class GraciasComponent {}
