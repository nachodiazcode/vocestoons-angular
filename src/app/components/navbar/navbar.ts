import { DOCUMENT } from '@angular/common';
import { Component, OnDestroy, OnInit, inject, signal } from '@angular/core';
import { NAV_LINKS } from '../../data/vocestoons.data';
import { ThemeService } from '../../services/theme.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  template: `
    <!-- Barra de progreso de lectura -->
    <div id="scrollProgress" aria-hidden="true" [style.width.%]="scrollProgress()"></div>

    <!-- NAVBAR -->
    <header
      id="siteHeader"
      [class.is-scrolled]="isScrolled()"
      class="fixed top-0 left-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-gray-100/80 transition-all duration-300"
    >
      <nav
        class="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 flex justify-between items-center h-[74px]"
        aria-label="Navegación principal"
      >
        <a
          href="#inicio"
          class="flex items-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 rounded-lg"
        >
          <img
            src="/img/logo-oscuro.png"
            alt="VocesToons"
            class="site-logo logo-light h-8 sm:h-9 w-auto shrink-0"
          />
          <img
            src="/img/logo-blanco.png"
            alt="VocesToons"
            class="site-logo logo-dark h-8 sm:h-9 w-auto shrink-0"
          />
        </a>

        <ul
          id="navbar"
          class="hidden xl:flex items-center gap-6 2xl:gap-7 text-[0.9rem] font-medium whitespace-nowrap"
        >
          @for (link of navLinks; track link.id) {
            <li>
              <a
                [href]="'#' + link.id"
                class="nav-link"
                [class.active]="activeSection() === link.id"
              >
                {{ link.label }}
              </a>
            </li>
          }
        </ul>

        <div class="hidden xl:flex items-center gap-3 shrink-0 whitespace-nowrap">
          <button
            type="button"
            (click)="theme.toggle()"
            class="theme-toggle inline-flex w-10 h-10 rounded-full items-center justify-center text-ink-700 hover:text-brand-500 hover:bg-brand-50 border border-gray-200/80 transition cursor-pointer"
            [attr.aria-label]="theme.isDark() ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro'"
            [attr.aria-pressed]="theme.isDark()"
            title="Cambiar tema"
          >
            <svg
              class="icon-moon w-[18px] h-[18px]"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              stroke-width="2"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M21.752 15.002A9.72 9.72 0 0 1 18 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 0 0 3 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 0 0 9.002-5.998Z"
              />
            </svg>
            <svg
              class="icon-sun w-[18px] h-[18px]"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              stroke-width="2"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M12 3v2.25m6.364.386-1.591 1.591M21 12h-2.25m-.386 6.364-1.591-1.591M12 18.75V21m-4.773-4.227-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0Z"
              />
            </svg>
          </button>

          <a
            href="#postula"
            class="text-sm font-semibold text-ink-700 hover:text-brand-500 px-3 py-2 rounded-full transition"
          >
            Postula
          </a>
          <a
            href="#contacto"
            class="btn-shine inline-flex items-center gap-2 px-5 py-2.5 bg-brand-500 hover:bg-brand-600 text-white text-sm font-semibold rounded-full shadow-md shadow-brand-500/20 hover:shadow-lg hover:shadow-brand-500/30 transition-all duration-200"
          >
            Contáctanos
            <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.2">
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"
              />
            </svg>
          </a>
        </div>

        <div class="xl:hidden flex items-center gap-2">
          <button
            type="button"
            (click)="theme.toggle()"
            class="theme-toggle inline-flex w-10 h-10 rounded-full items-center justify-center text-ink-700 hover:text-brand-500 hover:bg-brand-50 border border-gray-200/80 transition cursor-pointer"
            [attr.aria-label]="theme.isDark() ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro'"
            [attr.aria-pressed]="theme.isDark()"
            title="Cambiar tema"
          >
            <svg
              class="icon-moon w-[18px] h-[18px]"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              stroke-width="2"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M21.752 15.002A9.72 9.72 0 0 1 18 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 0 0 3 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 0 0 9.002-5.998Z"
              />
            </svg>
            <svg
              class="icon-sun w-[18px] h-[18px]"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              stroke-width="2"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M12 3v2.25m6.364.386-1.591 1.591M21 12h-2.25m-.386 6.364-1.591-1.591M12 18.75V21m-4.773-4.227-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0Z"
              />
            </svg>
          </button>

          <button
            id="menuBtn"
            type="button"
            (click)="toggleMobileMenu()"
            [class.is-open]="mobileMenuOpen()"
            class="xl:hidden flex flex-col justify-center items-center w-10 h-10 rounded-xl hover:bg-brand-50 gap-[4px] transition cursor-pointer"
            aria-label="Abrir menú"
            [attr.aria-expanded]="mobileMenuOpen()"
            aria-controls="mobileMenu"
          >
            <span class="w-5 h-0.5 bg-ink-900 rounded-full transition-all duration-200"></span>
            <span class="w-5 h-0.5 bg-brand-500 rounded-full transition-all duration-200"></span>
            <span class="w-5 h-0.5 bg-ink-900 rounded-full transition-all duration-200"></span>
          </button>
        </div>
      </nav>

      <!-- Mobile Menu -->
      @if (mobileMenuOpen()) {
        <div
          id="mobileMenu"
          class="xl:hidden bg-white/95 backdrop-blur-lg border-t border-gray-100 px-6 py-5 shadow-xl"
        >
          <div class="flex flex-col gap-1 text-base font-medium">
            @for (link of navLinks; track link.id) {
              <a
                [href]="'#' + link.id"
                (click)="closeMobileMenu()"
                class="mobile-link py-2.5 px-3 rounded-xl hover:bg-brand-50 hover:text-brand-500 transition"
              >
                {{ link.label }}
              </a>
            }
            <a
              href="#postula"
              (click)="closeMobileMenu()"
              class="mobile-link py-2.5 px-3 rounded-xl hover:bg-brand-50 hover:text-brand-500 transition"
            >
              Postula como talento
            </a>
            <a
              href="#contacto"
              (click)="closeMobileMenu()"
              class="mobile-link mt-3 text-center py-3 px-5 bg-brand-500 hover:bg-brand-600 text-white font-semibold rounded-full shadow-md shadow-brand-500/25 transition"
            >
              ¡Contáctanos!
            </a>
          </div>
        </div>
      }
    </header>
  `,
})
export class NavbarComponent implements OnInit, OnDestroy {
  private readonly doc = inject(DOCUMENT);
  readonly theme = inject(ThemeService);

  readonly navLinks = NAV_LINKS;
  readonly mobileMenuOpen = signal(false);
  readonly isScrolled = signal(false);
  readonly scrollProgress = signal(0);
  readonly activeSection = signal('inicio');

  private readonly onScrollBound = () => this.handleScroll();

  ngOnInit(): void {
    const win = this.doc.defaultView;
    if (!win) return;
    win.addEventListener('scroll', this.onScrollBound, { passive: true });
    this.handleScroll();
  }

  ngOnDestroy(): void {
    this.doc.defaultView?.removeEventListener('scroll', this.onScrollBound);
  }

  toggleMobileMenu(): void {
    this.mobileMenuOpen.update((open) => !open);
  }

  closeMobileMenu(): void {
    this.mobileMenuOpen.set(false);
  }

  private handleScroll(): void {
    const win = this.doc.defaultView;
    if (!win) return;

    const scrollY = win.scrollY;
    this.isScrolled.set(scrollY > 18);

    const docHeight = this.doc.documentElement.scrollHeight - win.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, (scrollY / docHeight) * 100) : 0;
    this.scrollProgress.set(pct);

    const scrollPos = scrollY + 140;
    let current = this.navLinks[0].id;
    for (const item of this.navLinks) {
      const section = this.doc.getElementById(item.id);
      if (section && section.offsetTop <= scrollPos) {
        current = item.id;
      }
    }
    this.activeSection.set(current);
  }
}
