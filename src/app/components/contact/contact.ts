import { Component, computed, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ContactMode, ContactModeService } from '../../services/contact-mode.service';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [ReactiveFormsModule],
  template: `
    <section id="contacto" class="py-24 lg:py-32 px-5 sm:px-6 bg-white">
      <div class="max-w-6xl mx-auto reveal">
        <div
          class="grid grid-cols-1 lg:grid-cols-12 rounded-[2rem] bg-white border border-gray-200/90 shadow-2xl shadow-ink-900/5 overflow-hidden"
        >
          <!-- Columna izquierda: formulario -->
          <div class="lg:col-span-7 p-7 sm:p-10 lg:p-12 text-left">
            <span class="inline-block text-xs font-bold uppercase tracking-[0.18em] text-brand-500 mb-3">
              Hablemos
            </span>
            <h2
              id="formHeading"
              class="font-display text-3xl sm:text-4xl font-extrabold text-ink-900 mb-3 tracking-tight"
            >
              @if (isPostula()) {
                Postula tu <span class="text-gradient">voz</span>
              } @else {
                ¿Empezamos<span class="text-gradient">?</span>
              }
            </h2>
            <p class="text-ink-500 text-base leading-relaxed mb-7">
              @if (isPostula()) {
                Cuéntanos sobre tu experiencia como actor o actriz de voz y comparte el enlace a tu demo
                vocal.
              } @else {
                Completa este formulario y nos contactaremos contigo para dar vida a tu proyecto animado con
                nuestras voces.
              }
            </p>

            <!-- Selector de motivo (Proyecto vs Postulación) -->
            <div
              class="inline-flex p-1 rounded-2xl bg-gray-100 mb-7 w-full sm:w-auto"
              role="tablist"
              aria-label="Tipo de consulta"
            >
              <button
                type="button"
                role="tab"
                [attr.aria-selected]="!isPostula()"
                [class.is-selected]="!isPostula()"
                (click)="setMode('proyecto')"
                class="mode-tab flex-1 sm:flex-initial px-4 py-2 rounded-xl text-sm font-semibold text-ink-500 cursor-pointer"
              >
                Cotizar proyecto
              </button>
              <button
                type="button"
                role="tab"
                [attr.aria-selected]="isPostula()"
                [class.is-selected]="isPostula()"
                (click)="setMode('postula')"
                class="mode-tab flex-1 sm:flex-initial px-4 py-2 rounded-xl text-sm font-semibold text-ink-500 cursor-pointer"
              >
                Postular como voz
              </button>
            </div>

            <form
              class="space-y-5"
              name="contacto"
              method="POST"
              [formGroup]="form"
              (ngSubmit)="onSubmit()"
              novalidate
            >
              <input type="hidden" name="form-name" value="contacto" />
              <p class="hidden" aria-hidden="true">
                <label>
                  No llenar:
                  <input formControlName="botField" name="bot-field" tabindex="-1" autocomplete="off" />
                </label>
              </p>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label for="nombre" class="block text-sm font-semibold text-ink-900 mb-1.5">Nombre</label>
                  <input
                    type="text"
                    id="nombre"
                    name="nombre"
                    formControlName="nombre"
                    required
                    autocomplete="name"
                    [placeholder]="isPostula() ? 'Tu nombre artístico o completo' : 'Tu nombre o estudio'"
                    class="w-full bg-[#faf8fa] border border-gray-200 rounded-xl px-4 py-3 text-ink-900 placeholder-gray-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-500/30 focus:border-brand-500 transition"
                  />
                </div>

                <div>
                  <label for="email" class="block text-sm font-semibold text-ink-900 mb-1.5"
                    >Correo electrónico</label
                  >
                  <input
                    type="email"
                    id="email"
                    name="email"
                    formControlName="email"
                    required
                    autocomplete="email"
                    placeholder="hola@tuestudio.cl"
                    class="w-full bg-[#faf8fa] border border-gray-200 rounded-xl px-4 py-3 text-ink-900 placeholder-gray-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-500/30 focus:border-brand-500 transition"
                  />
                </div>
              </div>

              <div>
                <label for="mensaje" class="block text-sm font-semibold text-ink-900 mb-1.5">
                  @if (isPostula()) {
                    Tu experiencia y enlace a tu demo vocal
                  } @else {
                    ¡Cuéntanos sobre tu proyecto animado!
                  }
                </label>
                <textarea
                  id="mensaje"
                  name="mensaje"
                  formControlName="mensaje"
                  rows="4"
                  required
                  [placeholder]="
                    isPostula()
                      ? 'Cuéntanos de qué país eres, tu rango vocal, experiencia y pega aquí el link a tu demo reel...'
                      : 'Cuéntanos sobre los personajes, cantidad de episodios, fechas estimadas...'
                  "
                  class="w-full bg-[#faf8fa] border border-gray-200 rounded-xl px-4 py-3 text-ink-900 placeholder-gray-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-500/30 focus:border-brand-500 transition resize-y"
                ></textarea>
              </div>

              <!-- Estados de envío -->
              @if (successVisible()) {
                <div
                  role="status"
                  aria-live="polite"
                  [class.opacity-0]="successFading()"
                  class="flex items-center gap-3 rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-sm text-emerald-800 font-medium transition-opacity duration-500"
                >
                  <svg
                    class="w-5 h-5 text-emerald-600 shrink-0"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    stroke-width="2.2"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                    />
                  </svg>
                  <span>¡Gracias! Tu mensaje ha sido enviado exitosamente. Te responderemos pronto.</span>
                </div>
              }

              @if (errorMessage()) {
                <div
                  role="alert"
                  class="flex items-center gap-3 rounded-xl bg-rose-50 border border-rose-200 px-4 py-3 text-sm text-rose-700 font-medium"
                >
                  <svg
                    class="w-5 h-5 text-rose-600 shrink-0"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    stroke-width="2.2"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      d="M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z"
                    />
                  </svg>
                  <span>{{ errorMessage() }}</span>
                </div>
              }

              <button
                type="submit"
                [disabled]="submitting()"
                class="btn-shine w-full inline-flex items-center justify-center gap-2.5 bg-brand-500 hover:bg-brand-600 disabled:opacity-60 disabled:cursor-not-allowed text-white font-bold py-3.5 px-6 text-base rounded-full transition-all duration-200 shadow-lg shadow-brand-500/25 hover:shadow-xl hover:shadow-brand-500/35 cursor-pointer"
              >
                <span>{{ submitting() ? 'Enviando...' : 'Enviar mensaje' }}</span>
                <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.4">
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M6 12 3.269 3.125A59.769 59.769 0 0 1 21.485 12 59.768 59.768 0 0 1 3.27 20.875L5.999 12Zm0 0h7.5"
                  />
                </svg>
              </button>
            </form>
          </div>

          <!-- Columna derecha: ilustración y datos -->
          <div
            class="lg:col-span-5 relative bg-gradient-to-br from-brand-50 via-[#fdf5fa] to-white p-8 sm:p-10 flex flex-col justify-between items-center text-center border-t lg:border-t-0 lg:border-l border-brand-100/80"
          >
            <div class="relative my-auto py-4 flex items-center justify-center">
              <div
                aria-hidden="true"
                class="sound-ring absolute w-64 h-64 rounded-full border-2 border-dashed border-brand-200"
              ></div>
              <div aria-hidden="true" class="absolute w-44 h-44 rounded-full bg-brand-100/60 blur-2xl"></div>
              <img
                src="/img/cantante.jpg"
                alt="Ilustración de personaje animado dando voz"
                class="relative w-56 sm:w-64 h-auto object-contain mix-blend-multiply select-none"
                loading="lazy"
              />
            </div>

            <div class="w-full pt-6 border-t border-brand-100 text-left space-y-3">
              <p class="text-xs font-bold uppercase tracking-wider text-brand-500">Contacto directo</p>
              <div class="flex items-center justify-between gap-2 flex-wrap">
                <a
                  href="mailto:contacto@vocestoons.cl"
                  class="inline-flex items-center gap-2 text-sm font-semibold text-ink-900 hover:text-brand-500 transition"
                >
                  <svg
                    class="w-4 h-4 text-brand-500"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    stroke-width="2"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75"
                    />
                  </svg>
                  contacto@vocestoons.cl
                </a>
                <button
                  type="button"
                  (click)="copyEmail()"
                  class="px-2.5 py-1 rounded-lg bg-white hover:bg-brand-50 border border-brand-200/80 text-[0.72rem] font-semibold text-brand-600 transition cursor-pointer"
                >
                  {{ copied() ? '¡Copiado!' : 'Copiar' }}
                </button>
              </div>
              <p class="text-xs text-ink-500">
                Chile · Grabaciones presenciales y remotas para toda Latinoamérica y el mundo.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class ContactComponent {
  private readonly fb = inject(FormBuilder);
  private readonly contactModeService = inject(ContactModeService);

  readonly isPostula = computed(() => this.contactModeService.mode() === 'postula');
  readonly submitting = signal(false);
  readonly errorMessage = signal('');
  readonly successVisible = signal(false);
  readonly successFading = signal(false);
  readonly copied = signal(false);

  readonly form = this.fb.nonNullable.group({
    nombre: ['', [Validators.required]],
    email: ['', [Validators.required]],
    mensaje: ['', [Validators.required]],
    botField: [''],
  });

  setMode(mode: ContactMode): void {
    this.contactModeService.setMode(mode);
  }

  copyEmail(): void {
    navigator.clipboard?.writeText('contacto@vocestoons.cl').then(() => {
      this.copied.set(true);
      setTimeout(() => this.copied.set(false), 2000);
    });
  }

  async onSubmit(): Promise<void> {
    this.errorMessage.set('');
    this.successVisible.set(false);
    this.successFading.set(false);

    const nombre = this.form.controls.nombre.value.trim();
    const email = this.form.controls.email.value.trim();
    const mensaje = this.form.controls.mensaje.value.trim();
    const botField = this.form.controls.botField.value;

    if (!nombre || !email || !mensaje) {
      this.errorMessage.set('Por favor completa todos los campos obligatorios.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      this.errorMessage.set('Por favor ingresa un correo electrónico válido.');
      return;
    }

    const mode = this.contactModeService.mode();
    const subject =
      mode === 'postula'
        ? `Nueva postulación de voz: ${nombre} — VocesToons`
        : `Nuevo mensaje de proyecto: ${nombre} — VocesToons`;

    const params = new URLSearchParams();
    params.set('form-name', 'contacto');
    params.set('bot-field', botField);
    params.set('tipo', mode);
    params.set('subject', subject);
    params.set('nombre', nombre);
    params.set('email', email);
    params.set('mensaje', mensaje);

    this.submitting.set(true);

    try {
      const response = await fetch('/__forms.html', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: params.toString(),
      });

      if (response.ok) {
        this.successVisible.set(true);
        this.form.reset();
        setTimeout(() => {
          this.successFading.set(true);
          setTimeout(() => {
            this.successVisible.set(false);
            this.successFading.set(false);
          }, 500);
        }, 6000);
      } else {
        this.errorMessage.set('No se pudo enviar tu mensaje. Intenta nuevamente.');
      }
    } catch {
      this.errorMessage.set(
        'Ocurrió un error al conectar con el servidor. Puedes escribirnos a contacto@vocestoons.cl.'
      );
    } finally {
      this.submitting.set(false);
    }
  }
}
