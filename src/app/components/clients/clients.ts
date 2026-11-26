import { Component, output } from '@angular/core';
import { CLIENT_PROJECTS, ClientProject } from '../../data/vocestoons.data';

@Component({
  selector: 'app-clients',
  standalone: true,
  template: `
    <section id="clientes" class="py-24 lg:py-32 px-5 sm:px-6 bg-[#faf8fa]">
      <div class="max-w-7xl mx-auto">
        <div class="max-w-2xl mx-auto text-center mb-16 reveal">
          <span class="inline-block text-xs font-bold uppercase tracking-[0.18em] text-brand-500 mb-3">
            Portafolio y aliados
          </span>
          <h2
            class="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-ink-900 tracking-tight leading-tight"
          >
            Estos son algunos de <span class="text-gradient">nuestros clientes</span>
          </h2>
          <p class="mt-4 text-base sm:text-lg text-ink-500">
            Haz clic en cualquier estudio para ver el póster completo y detalles del proyecto.
          </p>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8">
          @for (client of clients; track client.studio) {
            <article
              tabindex="0"
              role="button"
              (click)="projectSelected.emit(client)"
              (keydown)="onCardKeydown($event, client)"
              class="project-card studio-card reveal group cursor-pointer bg-white rounded-3xl border border-gray-200/75 hover:border-brand-300 overflow-hidden flex flex-col focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
              [class.reveal-delay-1]="client.delayClass === 'reveal-delay-1'"
              [class.reveal-delay-2]="client.delayClass === 'reveal-delay-2'"
            >
              <div class="relative aspect-[4/3] overflow-hidden bg-ink-950">
                <img
                  [src]="client.img"
                  [alt]="client.alt"
                  class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  [class.object-top]="client.objectPosition === 'top'"
                  [class.object-center]="client.objectPosition === 'center'"
                  loading="lazy"
                />
                <span
                  class="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-ink-950/75 backdrop-blur-md text-white text-[0.72rem] font-semibold"
                >
                  {{ client.cardBadge }}
                </span>
                <span
                  class="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200 px-3 py-1 rounded-full bg-white/95 text-ink-900 text-xs font-bold shadow"
                >
                  Ver ficha →
                </span>
              </div>
              <div class="p-6 flex-1 flex flex-col text-left">
                <h3
                  class="font-display text-xl font-bold text-ink-900 group-hover:text-brand-500 transition mb-2"
                >
                  {{ client.studio }}
                </h3>
                <p class="text-ink-700 text-sm leading-relaxed" [innerHTML]="client.descHtml"></p>
              </div>
            </article>
          }
        </div>
      </div>
    </section>
  `,
})
export class ClientsComponent {
  readonly clients = CLIENT_PROJECTS;
  readonly projectSelected = output<ClientProject>();

  onCardKeydown(event: KeyboardEvent, client: ClientProject): void {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      this.projectSelected.emit(client);
    }
  }
}
