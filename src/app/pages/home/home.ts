import { DOCUMENT } from '@angular/common';
import { AfterViewInit, Component, ElementRef, OnDestroy, inject, signal } from '@angular/core';
import { AboutBentoComponent } from '../../components/about-bento/about-bento';
import { ClientsComponent } from '../../components/clients/clients';
import { ContactComponent } from '../../components/contact/contact';
import { FooterComponent } from '../../components/footer/footer';
import { HeroDeckComponent } from '../../components/hero-deck/hero-deck';
import { HowItWorksComponent } from '../../components/how-it-works/how-it-works';
import { MarqueeComponent } from '../../components/marquee/marquee';
import { NavbarComponent } from '../../components/navbar/navbar';
import { PostulaBannerComponent } from '../../components/postula-banner/postula-banner';
import { ProjectModalComponent } from '../../components/project-modal/project-modal';
import { ServicesComponent } from '../../components/services/services';
import { StudioBoothComponent } from '../../components/studio-booth/studio-booth';
import { ClientProject } from '../../data/vocestoons.data';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    NavbarComponent,
    HeroDeckComponent,
    MarqueeComponent,
    AboutBentoComponent,
    ServicesComponent,
    HowItWorksComponent,
    StudioBoothComponent,
    ClientsComponent,
    ContactComponent,
    PostulaBannerComponent,
    FooterComponent,
    ProjectModalComponent,
  ],
  template: `
    <app-navbar />

    <main>
      <app-hero-deck />
      <app-marquee />
      <app-about-bento />
      <app-services />
      <app-how-it-works />
      <app-studio-booth />
      <app-clients (projectSelected)="selectedProject.set($event)" />
      <app-contact />
      <app-postula-banner />
    </main>

    <app-footer />

    <app-project-modal [project]="selectedProject()" (closed)="selectedProject.set(null)" />

    <!-- Botón volver arriba -->
    <a
      href="#inicio"
      id="backToTop"
      aria-label="Volver al inicio"
      [class.is-visible]="showBackToTop()"
      class="fixed bottom-6 right-6 z-40 w-11 h-11 rounded-full bg-ink-950 hover:bg-brand-500 text-white shadow-xl flex items-center justify-center border border-white/15"
    >
      <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.4">
        <path stroke-linecap="round" stroke-linejoin="round" d="m4.5 15.75 7.5-7.5 7.5 7.5" />
      </svg>
    </a>
  `,
})
export class HomeComponent implements AfterViewInit, OnDestroy {
  private readonly doc = inject(DOCUMENT);
  private readonly host: ElementRef<HTMLElement> = inject(ElementRef);

  readonly selectedProject = signal<ClientProject | null>(null);
  readonly showBackToTop = signal(false);

  private readonly observers: IntersectionObserver[] = [];
  private readonly cleanups: Array<() => void> = [];
  private skewTimer: ReturnType<typeof setTimeout> | null = null;

  ngAfterViewInit(): void {
    const win = this.doc.defaultView;
    if (!win) return;

    const root = this.host.nativeElement;
    const reduceMotion = win.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = win.matchMedia('(hover: hover) and (pointer: fine)').matches;

    // Back-to-top visibility
    const onBackToTopScroll = () => {
      this.showBackToTop.set(win.scrollY > 520);
    };
    win.addEventListener('scroll', onBackToTopScroll, { passive: true });
    this.cleanups.push(() => win.removeEventListener('scroll', onBackToTopScroll));
    onBackToTopScroll();

    // Reveal on scroll
    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: '0px 0px -10px 0px' }
    );
    this.observers.push(revealObserver);

    root.querySelectorAll('.reveal').forEach((el: Element) => {
      if (el.getBoundingClientRect().top < win.innerHeight * 0.95) {
        el.classList.add('is-visible');
      } else {
        revealObserver.observe(el);
      }
    });

    // Títulos palabra por palabra
    if (!reduceMotion) {
      const titles = Array.from(root.querySelectorAll('main h1, main section h2')).filter(
        (t) => t.id !== 'formHeading'
      );
      titles.forEach((t) => this.splitTitle(t));

      const titleObserver = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-split-visible');
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.2 }
      );
      this.observers.push(titleObserver);

      titles.forEach((t) => {
        if (t.tagName === 'H1') {
          win.requestAnimationFrame(() =>
            setTimeout(() => t.classList.add('is-split-visible'), 120)
          );
        } else {
          titleObserver.observe(t);
        }
      });
    }

    // Parallax + marquee skew
    if (!reduceMotion) {
      const parallaxEls = Array.from(root.querySelectorAll<HTMLElement>('[data-parallax]'));
      const marqueeWrapper = root.querySelector<HTMLElement>('.marquee-wrapper');
      let lastScrollY = win.scrollY;
      let ticking = false;

      const updateMagicScroll = () => {
        ticking = false;
        const vh = win.innerHeight;
        parallaxEls.forEach((el) => {
          const section = el.closest('section') ?? el.parentElement;
          if (!section) return;
          const rect = section.getBoundingClientRect();
          if (rect.bottom < -200 || rect.top > vh + 200) return;
          const factor = parseFloat(el.dataset['parallax'] ?? '0');
          const offset = (rect.top + rect.height / 2 - vh / 2) * factor;
          el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
        });

        if (marqueeWrapper) {
          const velocity = win.scrollY - lastScrollY;
          const skew = Math.max(-12, Math.min(12, velocity * -0.35));
          marqueeWrapper.style.setProperty('--marquee-skew', `${skew.toFixed(2)}deg`);
          if (this.skewTimer) clearTimeout(this.skewTimer);
          this.skewTimer = setTimeout(
            () => marqueeWrapper.style.setProperty('--marquee-skew', '0deg'),
            120
          );
        }
        lastScrollY = win.scrollY;
      };

      const onMagicScroll = () => {
        if (!ticking) {
          ticking = true;
          win.requestAnimationFrame(updateMagicScroll);
        }
      };

      win.addEventListener('scroll', onMagicScroll, { passive: true });
      this.cleanups.push(() => win.removeEventListener('scroll', onMagicScroll));
      updateMagicScroll();
    }

    // Botones magnéticos
    if (!reduceMotion && finePointer) {
      root.querySelectorAll<HTMLElement>('a.bg-brand-500, button.bg-brand-500').forEach((btn) => {
        if (btn.classList.contains('mobile-link') || btn.classList.contains('w-full')) return;
        btn.classList.add('magnetic');
        const onMove = (e: MouseEvent) => {
          const r = btn.getBoundingClientRect();
          const x = (e.clientX - r.left - r.width / 2) * 0.22;
          const y = (e.clientY - r.top - r.height / 2) * 0.3;
          btn.style.translate = `${x.toFixed(1)}px ${y.toFixed(1)}px`;
        };
        const onLeave = () => {
          btn.style.translate = '';
        };
        btn.addEventListener('mousemove', onMove);
        btn.addEventListener('mouseleave', onLeave);
        this.cleanups.push(() => {
          btn.removeEventListener('mousemove', onMove);
          btn.removeEventListener('mouseleave', onLeave);
        });
      });
    }

    // Luz que sigue al mouse en tarjetas
    if (finePointer) {
      root.querySelectorAll<HTMLElement>('.studio-card, .booth-card').forEach((card) => {
        const onMove = (e: MouseEvent) => {
          const r = card.getBoundingClientRect();
          card.style.setProperty('--mx', `${e.clientX - r.left}px`);
          card.style.setProperty('--my', `${e.clientY - r.top}px`);
        };
        card.addEventListener('mousemove', onMove);
        this.cleanups.push(() => card.removeEventListener('mousemove', onMove));
      });
    }

    // Contador animado
    const counterObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          obs.unobserve(entry.target);
          const el = entry.target as HTMLElement;
          const target = parseInt(el.dataset['target'] ?? '0', 10) || 0;
          if (reduceMotion) {
            el.textContent = String(target);
            return;
          }
          const start = performance.now();
          const dur = 1400;
          const step = (now: number) => {
            const p = Math.min(1, (now - start) / dur);
            el.textContent = String(Math.round(target * (1 - Math.pow(1 - p, 3))));
            if (p < 1) {
              win.requestAnimationFrame(step);
            } else {
              el.classList.add('is-done');
            }
          };
          el.textContent = '0';
          win.requestAnimationFrame(step);
        });
      },
      { threshold: 0.6 }
    );
    this.observers.push(counterObserver);
    root.querySelectorAll('.counter').forEach((c: Element) => counterObserver.observe(c));
  }

  ngOnDestroy(): void {
    this.observers.forEach((o) => o.disconnect());
    this.cleanups.forEach((fn) => fn());
    if (this.skewTimer) clearTimeout(this.skewTimer);
  }

  private splitTitle(el: Element): void {
    let i = 0;
    const walk = (node: Node) => {
      Array.from(node.childNodes).forEach((child) => {
        if (child.nodeType === Node.TEXT_NODE) {
          const parts = (child.textContent ?? '').split(/(\s+)/);
          const frag = this.doc.createDocumentFragment();
          parts.forEach((part) => {
            if (!part) return;
            if (/^\s+$/.test(part)) {
              frag.appendChild(this.doc.createTextNode(' '));
              return;
            }
            const span = this.doc.createElement('span');
            span.className = 'split-word';
            span.style.setProperty('--i', String(i++));
            span.textContent = part;
            frag.appendChild(span);
          });
          (child as ChildNode).replaceWith(frag);
        } else if (child.nodeType === Node.ELEMENT_NODE) {
          const childEl = child as HTMLElement;
          childEl.classList.add('split-word');
          childEl.style.setProperty('--i', String(i++));
        }
      });
    };
    walk(el);
    el.classList.add('split-title');
  }
}
