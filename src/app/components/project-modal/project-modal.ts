import { DOCUMENT } from '@angular/common';
import { Component, HostListener, effect, inject, input, output } from '@angular/core';
import { ClientProject } from '../../data/vocestoons.data';
import { ContactModeService } from '../../services/contact-mode.service';

@Component({
  selector: 'app-project-modal',
  standalone: true,
  template: `
    <div
      id="projectModal"
      class="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-ink-950/75 backdrop-blur-md"
      [class.is-open]="project() !== null"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modalStudio"
      [attr.aria-hidden]="project() === null ? 'true' : 'false'"
      (click)="onBackdropClick($event)"
    >
      <div
        class="modal-panel relative max-w-3xl w-full bg-white rounded-3xl overflow-hidden shadow-2xl grid grid-cols-1 md:grid-cols-12"
      >
        <button
          type="button"
          id="closeModalBtn"
          aria-label="Cerrar ficha"
          (click)="closed.emit()"
          class="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/90 hover:bg-brand-500 text-ink-900 hover:text-white shadow-md flex items-center justify-center transition cursor-pointer"
        >
          <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.4">
            <path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12" />
          </svg>
        </button>

        <div
          class="md:col-span-6 bg-ink-950 flex items-center justify-center max-h-[420px] md:max-h-[520px] overflow-hidden"
        >
          @if (project(); as active) {
            <img
              [src]="active.img"
              [alt]="active.work"
              class="w-full h-full object-contain bg-ink-950"
            />
          }
        </div>

        <div class="md:col-span-6 p-7 sm:p-8 flex flex-col justify-between text-left">
          @if (project(); as active) {
            <div>
              <span
                class="inline-block px-3 py-1 rounded-full bg-brand-50 text-brand-600 text-xs font-bold mb-4"
              >
                {{ active.badge }}
              </span>
              <h3
                id="modalStudio"
                class="font-display text-2xl sm:text-3xl font-extrabold text-ink-900 leading-tight"
              >
                {{ active.studio }}
              </h3>
              <p class="text-sm font-semibold text-brand-500 mt-1 mb-4">{{ active.work }}</p>
              <p class="text-ink-700 text-sm sm:text-base leading-relaxed">{{ active.desc }}</p>
            </div>
          }

          <div class="mt-7 pt-5 border-t border-gray-100">
            <a
              href="#contacto"
              (click)="onQuoteClick()"
              class="btn-shine w-full inline-flex items-center justify-center gap-2 px-5 py-3 bg-brand-500 hover:bg-brand-600 text-white text-sm font-bold rounded-full shadow-md shadow-brand-500/25 transition"
            >
              Cotizar voces para mi proyecto
              <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.4">
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"
                />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </div>
  `,
})
export class ProjectModalComponent {
  private readonly doc = inject(DOCUMENT);
  private readonly contactMode = inject(ContactModeService);

  readonly project = input<ClientProject | null>(null);
  readonly closed = output<void>();

  constructor() {
    effect(() => {
      this.doc.body.style.overflow = this.project() ? 'hidden' : '';
    });
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.project()) {
      this.closed.emit();
    }
  }

  onBackdropClick(event: MouseEvent): void {
    if (event.target === event.currentTarget) {
      this.closed.emit();
    }
  }

  onQuoteClick(): void {
    this.closed.emit();
    this.contactMode.setMode('proyecto');
  }
}
