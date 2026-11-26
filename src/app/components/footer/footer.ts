import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  template: `
    <footer class="bg-ink-950 text-gray-300 border-t border-white/10">
      <div class="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-14 grid grid-cols-1 md:grid-cols-12 gap-10">
        <!-- Logo transparente en blanco sobre fondo oscuro -->
        <div class="md:col-span-5 text-left">
          <a href="#inicio" class="inline-flex items-center mb-5">
            <img src="/img/logo-blanco.png" alt="VocesToons" class="h-8 w-auto" />
          </a>
          <p class="text-gray-400 text-sm sm:text-base leading-relaxed max-w-sm">
            Nos comprometemos con tus proyectos animados como si fueran nuestros. Casting, dirección y
            producción de voces desde Chile al mundo.
          </p>
        </div>

        <!-- Navegación -->
        <div class="md:col-span-3 text-left">
          <h3 class="font-display text-xs font-bold uppercase tracking-[0.16em] text-white mb-4">
            Navegación
          </h3>
          <ul class="text-sm text-gray-400 space-y-2.5">
            <li><a href="#inicio" class="hover:text-brand-400 transition">Inicio</a></li>
            <li><a href="#quienes-somos" class="hover:text-brand-400 transition">Quiénes somos</a></li>
            <li><a href="#servicios" class="hover:text-brand-400 transition">Servicios</a></li>
            <li><a href="#como-funciona" class="hover:text-brand-400 transition">¿Cómo funciona?</a></li>
          </ul>
        </div>

        <!-- Estudio -->
        <div class="md:col-span-4 text-left">
          <h3 class="font-display text-xs font-bold uppercase tracking-[0.16em] text-white mb-4">
            Estudio
          </h3>
          <ul class="text-sm text-gray-400 space-y-2.5">
            <li><a href="#que-obtendras" class="hover:text-brand-400 transition">En el estudio</a></li>
            <li><a href="#clientes" class="hover:text-brand-400 transition">Clientes y proyectos</a></li>
            <li><a href="#postula" class="hover:text-brand-400 transition">Postula como talento</a></li>
            <li>
              <a
                href="mailto:contacto@vocestoons.cl"
                class="hover:text-brand-400 transition font-semibold text-white"
              >
                contacto@vocestoons.cl
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div class="border-t border-white/10 py-6 px-5 text-center text-xs sm:text-sm text-gray-500">
        &copy; {{ currentYear }} VocesToons. Todos los derechos reservados.
      </div>
    </footer>
  `,
})
export class FooterComponent {
  readonly currentYear = new Date().getFullYear();
}
