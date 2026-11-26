import { DOCUMENT } from '@angular/common';
import {
  Component,
  ElementRef,
  OnDestroy,
  OnInit,
  ViewChild,
  computed,
  inject,
  signal,
} from '@angular/core';
import { HERO_POSTERS } from '../../data/vocestoons.data';

type CardAnimState = '' | 'is-leaving-next' | 'is-leaving-prev' | 'is-entering-prev';

@Component({
  selector: 'app-hero-deck',
  standalone: true,
  template: `
    <section
      id="inicio"
      class="relative overflow-hidden pt-28 pb-16 lg:pt-24 lg:pb-10 lg:min-h-[100svh] lg:flex lg:items-center"
    >
      <!-- Luces ambientales de estudio -->
      <div
        aria-hidden="true"
        data-parallax="0.18"
        class="pointer-events-none absolute -top-28 right-0 w-[560px] h-[560px] rounded-full bg-gradient-to-br from-brand-200/45 via-fuchsia-100/40 to-transparent blur-3xl"
      ></div>
      <div
        aria-hidden="true"
        data-parallax="-0.12"
        class="pointer-events-none absolute bottom-0 -left-24 w-[420px] h-[420px] rounded-full bg-gradient-to-tr from-brand-100/55 via-amber-50/40 to-transparent blur-3xl"
      ></div>
      <div aria-hidden="true" class="pointer-events-none absolute inset-0 bg-studio-dots opacity-50"></div>

      <div
        class="relative w-full max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center"
      >
        <!-- Columna izquierda: copy editorial -->
        <div class="lg:col-span-6 xl:col-span-7 text-left">
          <div
            class="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/90 backdrop-blur-sm border border-brand-200/90 shadow-sm text-brand-600 text-xs sm:text-sm font-semibold mb-6"
          >
            <span class="flex items-end gap-[2.5px] h-4" aria-hidden="true">
              <span class="eq-bar"></span>
              <span class="eq-bar"></span>
              <span class="eq-bar"></span>
              <span class="eq-bar"></span>
              <span class="eq-bar"></span>
            </span>
            Voice Acting para animación · Chile al mundo
          </div>

          <h1
            class="font-display text-[2.35rem] sm:text-5xl lg:text-[3.65rem] font-extrabold text-ink-900 leading-[1.06] tracking-tight"
          >
            ¡Ayudamos a dar vida a tus
            <span class="text-gradient">historias</span> con
            <span class="relative inline-block text-gradient hero-underline">
              nuestras voces!
              <svg
                aria-hidden="true"
                class="absolute -bottom-2 left-0 w-full h-3 text-brand-300/80"
                viewBox="0 0 260 14"
                fill="none"
                preserveAspectRatio="none"
              >
                <path
                  d="M3 10.5C58 3.2 145 2.5 257 9.5"
                  stroke="currentColor"
                  stroke-width="5"
                  stroke-linecap="round"
                />
              </svg>
            </span>
          </h1>

          <p class="mt-7 text-lg sm:text-xl text-ink-700 leading-relaxed max-w-xl">
            Te ayudamos a <strong class="font-semibold text-ink-900">buscar, elegir, dirigir</strong> y
            <strong class="font-semibold text-ink-900">producir</strong> de manera eficaz y profesional las
            voces de tu próximo proyecto animado.
          </p>

          <div class="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#contacto"
              class="btn-shine inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-brand-500 hover:bg-brand-600 text-white font-semibold rounded-full shadow-lg shadow-brand-500/25 hover:shadow-xl hover:shadow-brand-500/35 hover:-translate-y-0.5 transition-all duration-200"
            >
              Cotizar mi proyecto
              <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.4">
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"
                />
              </svg>
            </a>
            <a
              href="#clientes"
              class="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-white hover:bg-gray-50 text-ink-900 font-semibold rounded-full border border-gray-200 hover:border-brand-200 shadow-sm transition-all duration-200"
            >
              <svg class="w-4 h-4 text-brand-500" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5.14v14l11-7-11-7z" />
              </svg>
              Explorar producciones
            </a>
          </div>

          <!-- Trust / Distribución -->
          <div class="mt-10 pt-7 border-t border-gray-200/80 flex flex-wrap items-center gap-x-5 gap-y-3">
            <span class="font-bold uppercase tracking-wider text-[0.7rem] text-ink-500"
              >Voces presentes en</span
            >
            <div class="flex flex-wrap items-center gap-2">
              <span
                class="px-3 py-1 rounded-full bg-white border border-gray-200/90 text-xs font-bold text-ink-800 shadow-2xs"
                >MAX</span
              >
              <span
                class="px-3 py-1 rounded-full bg-white border border-gray-200/90 text-xs font-bold text-ink-800 shadow-2xs"
                >Cartoon Network</span
              >
              <span
                class="px-3 py-1 rounded-full bg-white border border-gray-200/90 text-xs font-bold text-ink-800 shadow-2xs"
                >CNTV · NTV</span
              >
              <span
                class="px-3 py-1 rounded-full bg-brand-50 border border-brand-200/70 text-xs font-bold text-brand-600"
                >Selección Annecy</span
              >
            </div>
          </div>
        </div>

        <!-- Columna derecha: Deck de Pósters 3D -->
        <div class="lg:col-span-6 xl:col-span-5 flex flex-col items-center justify-center">
          <div
            id="heroCarousel"
            tabindex="0"
            aria-roledescription="carousel"
            aria-label="Proyectos destacados de VocesToons"
            class="poster-deck w-full max-w-[385px] sm:max-w-[415px] focus:outline-none"
            [class.is-paused]="isPaused()"
            (mouseenter)="stopAutoPlay()"
            (mouseleave)="onDeckMouseLeave()"
            (mousemove)="onDeckMouseMove($event)"
            (keydown)="onKeyDown($event)"
          >
            <!-- Resplandor detrás del deck -->
            <div
              aria-hidden="true"
              class="absolute -inset-6 rounded-[2.5rem] bg-gradient-to-tr from-brand-500/20 via-fuchsia-400/15 to-amber-300/20 blur-2xl"
            ></div>

            <!-- Mazo de cartas -->
            <div
              #deckStack
              id="deckStack"
              class="deck-stack relative aspect-[3/4] w-full"
              [style.transform]="tiltTransform()"
              (touchstart)="onTouchStart($event)"
              (touchend)="onTouchEnd($event)"
            >
              @for (poster of posters; track poster.title; let i = $index) {
                <div
                  class="deck-card border-4 border-white bg-ink-950"
                  [attr.data-pos]="getCardPos(i)"
                  [class.is-active]="getCardPos(i) === 0"
                  [class.is-leaving-next]="cardAnimations()[i] === 'is-leaving-next'"
                  [class.is-leaving-prev]="cardAnimations()[i] === 'is-leaving-prev'"
                  [class.is-entering-prev]="cardAnimations()[i] === 'is-entering-prev'"
                  [attr.aria-hidden]="getCardPos(i) === 0 ? 'false' : 'true'"
                  (animationend)="clearCardAnimation(i)"
                >
                  <img
                    [src]="poster.img"
                    [alt]="poster.alt"
                    class="w-full h-full object-cover object-top"
                    draggable="false"
                    [attr.loading]="poster.lazy ? 'lazy' : null"
                  />
                </div>
              }

              <!-- Chip superior discreto (contador) -->
              <div
                class="absolute top-3.5 right-3.5 z-[40] px-2.5 py-1 rounded-full bg-ink-950/65 backdrop-blur-md text-white text-[0.7rem] font-bold tracking-wider"
              >
                <span>{{ formattedCounter() }}</span> / 0{{ posters.length }}
              </div>

              <!-- Flechas limpias -->
              <button
                type="button"
                aria-label="Proyecto anterior"
                (click)="prevSlide()"
                class="absolute top-1/2 left-3 -translate-y-1/2 z-[40] w-10 h-10 rounded-full bg-white/90 hover:bg-brand-500 text-ink-900 hover:text-white shadow-lg backdrop-blur-sm flex items-center justify-center transition-all duration-200 hover:scale-105 cursor-pointer"
              >
                <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.4">
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M15.75 19.5 8.25 12l7.5-7.5"
                  />
                </svg>
              </button>
              <button
                type="button"
                aria-label="Siguiente proyecto"
                (click)="nextSlide()"
                class="absolute top-1/2 right-3 -translate-y-1/2 z-[40] w-10 h-10 rounded-full bg-white/90 hover:bg-brand-500 text-ink-900 hover:text-white shadow-lg backdrop-blur-sm flex items-center justify-center transition-all duration-200 hover:scale-105 cursor-pointer"
              >
                <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.4">
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="m8.25 4.5 7.5 7.5-7.5 7.5"
                  />
                </svg>
              </button>
            </div>

            <!-- Dock inferior fuera del póster -->
            <div
              class="relative z-20 mt-4 rounded-2xl bg-white/95 backdrop-blur-md border border-gray-200/80 shadow-lg shadow-ink-900/5 p-3.5 space-y-3"
            >
              <div class="flex items-baseline justify-between gap-2 text-left">
                <p class="font-display text-base sm:text-lg font-extrabold text-ink-900 leading-tight">
                  {{ activePoster().title }}
                </p>
                <p class="text-[0.72rem] font-semibold text-brand-500 shrink-0">
                  {{ activePoster().tag }}
                </p>
              </div>

              <!-- Miniaturas clickeables -->
              <div class="grid grid-cols-6 gap-2" role="tablist" aria-label="Elegir proyecto">
                @for (poster of posters; track poster.title; let i = $index) {
                  <button
                    type="button"
                    (click)="selectSlide(i)"
                    [attr.aria-label]="'Ver ' + poster.title"
                    [class.is-active]="currentSlide() === i"
                    class="poster-thumb w-full h-11 rounded-xl overflow-hidden border-2 border-transparent bg-ink-950 cursor-pointer"
                  >
                    <img [src]="poster.img" alt="" class="w-full h-full object-cover object-top" />
                  </button>
                }
              </div>

              <!-- Barra de progreso sincronizada -->
              <div class="w-full h-[3px] rounded-full bg-gray-100 overflow-hidden">
                @if (progressVisible()) {
                  <div class="carousel-progress-bar w-full"></div>
                }
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class HeroDeckComponent implements OnInit, OnDestroy {
  private readonly doc = inject(DOCUMENT);
  @ViewChild('deckStack') deckStackRef?: ElementRef<HTMLDivElement>;

  readonly posters = HERO_POSTERS;
  readonly currentSlide = signal(0);
  readonly isPaused = signal(false);
  readonly progressVisible = signal(true);
  readonly tiltTransform = signal('');
  readonly cardAnimations = signal<CardAnimState[]>(HERO_POSTERS.map(() => ''));

  readonly activePoster = computed(() => this.posters[this.currentSlide()]);
  readonly formattedCounter = computed(() => String(this.currentSlide() + 1).padStart(2, '0'));

  private autoPlayTimer: ReturnType<typeof setInterval> | null = null;
  private touchStartX: number | null = null;
  private reduceMotion = false;
  private finePointer = false;

  ngOnInit(): void {
    const win = this.doc.defaultView;
    if (win?.matchMedia) {
      this.reduceMotion = win.matchMedia('(prefers-reduced-motion: reduce)').matches;
      this.finePointer = win.matchMedia('(hover: hover) and (pointer: fine)').matches;
    }
    this.startAutoPlay();
  }

  ngOnDestroy(): void {
    this.stopAutoPlay();
  }

  getCardPos(index: number): number {
    return (index - this.currentSlide() + this.posters.length) % this.posters.length;
  }

  nextSlide(): void {
    this.goToSlide(this.currentSlide() + 1, 1);
    this.startAutoPlay();
  }

  prevSlide(): void {
    this.goToSlide(this.currentSlide() - 1, -1);
    this.startAutoPlay();
  }

  selectSlide(index: number): void {
    this.goToSlide(index, 0);
    this.startAutoPlay();
  }

  clearCardAnimation(index: number): void {
    this.cardAnimations.update((anims) => {
      if (!anims[index]) return anims;
      const copy = [...anims];
      copy[index] = '';
      return copy;
    });
  }

  startAutoPlay(): void {
    this.stopAutoPlay();
    this.isPaused.set(false);
    this.autoPlayTimer = setInterval(() => this.goToSlide(this.currentSlide() + 1, 1), 5000);
  }

  stopAutoPlay(): void {
    this.isPaused.set(true);
    if (this.autoPlayTimer) {
      clearInterval(this.autoPlayTimer);
      this.autoPlayTimer = null;
    }
  }

  onDeckMouseMove(event: MouseEvent): void {
    if (this.reduceMotion || !this.finePointer || !this.deckStackRef) return;
    const rect = this.deckStackRef.nativeElement.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    this.tiltTransform.set(
      `rotateY(${(px * 9).toFixed(2)}deg) rotateX(${(-py * 7).toFixed(2)}deg)`
    );
  }

  onDeckMouseLeave(): void {
    this.tiltTransform.set('');
    this.startAutoPlay();
  }

  onKeyDown(event: KeyboardEvent): void {
    if (event.key === 'ArrowRight') {
      this.nextSlide();
    } else if (event.key === 'ArrowLeft') {
      this.prevSlide();
    }
  }

  onTouchStart(event: TouchEvent): void {
    this.touchStartX = event.touches[0]?.clientX ?? null;
  }

  onTouchEnd(event: TouchEvent): void {
    if (this.touchStartX === null) return;
    const endX = event.changedTouches[0]?.clientX ?? this.touchStartX;
    const dx = endX - this.touchStartX;
    this.touchStartX = null;
    if (Math.abs(dx) < 40) return;
    if (dx < 0) {
      this.nextSlide();
    } else {
      this.prevSlide();
    }
  }

  private goToSlide(index: number, dir: -1 | 0 | 1): void {
    const prev = this.currentSlide();
    const next = (index + this.posters.length) % this.posters.length;
    this.currentSlide.set(next);

    if (prev !== next) {
      const nextAnims: CardAnimState[] = this.posters.map(() => '');
      if (dir >= 0) {
        nextAnims[prev] = dir === 0 && next < prev ? 'is-leaving-prev' : 'is-leaving-next';
      } else {
        nextAnims[next] = 'is-entering-prev';
      }
      this.cardAnimations.set(nextAnims);
    }

    this.restartProgressBar();
  }

  private restartProgressBar(): void {
    this.progressVisible.set(false);
    setTimeout(() => this.progressVisible.set(true), 0);
  }
}
