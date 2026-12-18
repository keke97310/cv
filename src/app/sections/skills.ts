import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  OnDestroy,
  signal,
  ViewChild,
} from '@angular/core';
import { FAMILIES, Family, SKILLS } from '../data';

@Component({
  selector: 'app-skills',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div
      class="wrap"
      #container
      (mouseenter)="onMouseEnter()"
      (mouseleave)="onMouseLeave()"
      (focusin)="onFocusIn()"
      (focusout)="onFocusOut()"
      (touchstart)="onTouchStart()"
    >
      <h2>Mon tableau <em class="s">périodique.</em></h2>
      <p class="intro">
        Six familles d'éléments. Choisis-en une pour l'allumer. La dernière ne s'apprend pas en formation.
      </p>
      <div class="chips" role="tablist" aria-label="Filtrer par famille">
        @for (family of families; track family.id) {
          <button
            class="chip"
            role="tab"
            type="button"
            [attr.aria-selected]="selected() === family.id"
            [attr.tabindex]="selected() === family.id ? 0 : -1"
            (click)="select(family.id)"
          >
            {{ family.label }}
          </button>
        }
      </div>
      <div class="table" role="tabpanel">
        @for (skill of skills; track skill.name; let i = $index) {
          <div
            class="tile"
            [class.terrain]="skill.family === 'terrain'"
            [class.off]="selected() !== 'tous' && selected() !== skill.family"
            tabindex="0"
          >
            <small>{{ i + 1 < 10 ? '0' : '' }}{{ i + 1 }}</small>
            <b>{{ skill.symbol }}</b>
            <span>{{ skill.name }}</span>
          </div>
        }
      </div>
    </div>
  `,
  styles: `
    .chips { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 28px; }
    .chip {
      padding: 8px 15px; border-radius: 999px; border: 1px solid transparent;
      background: color-mix(in srgb, var(--amber) 22%, var(--card)); font-size: 14px; font-weight: 500;
      transition: background 0.3s, color 0.3s;
    }
    .chip[aria-selected="true"] { background: var(--forest); color: var(--on-forest); }
    .table { margin-top: 24px; display: grid; grid-template-columns: repeat(auto-fill, minmax(92px, 1fr)); gap: 8px; }
    .tile {
      aspect-ratio: 1; border-radius: 12px; padding: 9px 10px; display: flex; flex-direction: column;
      justify-content: space-between; background: var(--forest); color: var(--on-forest);
      transition: opacity 0.6s ease-out, transform 0.6s ease-out;
    }
    .tile small { font-size: 10px; opacity: 0.65; }
    .tile b { font-size: 1.75rem; letter-spacing: -0.04em; line-height: 1; }
    .tile span { font-size: 11px; line-height: 1.15; opacity: 0.85; }
    .tile.terrain { background: var(--amber); color: var(--amber-ink); }
    .tile.off { opacity: 0.15; transform: scale(0.95); }
    .tile:focus { outline: 2px solid var(--amber); outline-offset: 2px; }
  `,
})
export class Skills implements AfterViewInit, OnDestroy {
  @ViewChild('container', { static: true }) containerRef!: ElementRef<HTMLElement>;

  protected readonly families = FAMILIES;
  protected readonly skills = SKILLS;
  protected readonly selected = signal<Family['id']>('tous');

  private readonly DELAY = 4000; // 4 secondes par famille
  private readonly RESUME_DELAY = 500; // délai avant reprise (rapide)
  private readonly MOBILE_RESUME_DELAY = 8000; // délai reprise mobile

  private timer: ReturnType<typeof setTimeout> | undefined;
  private resumeTimer: ReturnType<typeof setTimeout> | undefined;
  private observer: IntersectionObserver | undefined;

  private isVisible = false;
  private isTabActive = true;
  private isHovering = false;
  private hasFocus = false;
  private detailOpen = false;
  private prefersReducedMotion = false;
  private isMobile = false;
  private lastTouchTime = 0;

  ngAfterViewInit(): void {
    if (typeof window === 'undefined') return; // SSR

    // Détecter prefers-reduced-motion
    this.prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (this.prefersReducedMotion) {
      this.selected.set('tous');
      return; // Pas de défilement auto
    }

    // Détecter mobile (pas de hover)
    this.isMobile = 'ontouchstart' in window || navigator.maxTouchPoints > 0;

    // IntersectionObserver pour la visibilité de la section
    this.observer = new IntersectionObserver(
      (entries) => {
        this.isVisible = entries[0]?.isIntersecting ?? false;
        this.updateAutoPlay();
      },
      { threshold: 0.2 }
    );
    this.observer.observe(this.containerRef.nativeElement);

    // Écouter visibilitychange pour l'onglet actif
    document.addEventListener('visibilitychange', this.onVisibilityChange);

    this.updateAutoPlay();
  }

  ngOnDestroy(): void {
    this.clearTimers();
    this.observer?.disconnect();
    if (typeof document !== 'undefined') {
      document.removeEventListener('visibilitychange', this.onVisibilityChange);
    }
  }

  // === Interactions souris ===

  protected onMouseEnter(): void {
    if (this.prefersReducedMotion || this.isMobile) return;
    this.isHovering = true;
    this.pause();
  }

  protected onMouseLeave(): void {
    if (this.prefersReducedMotion || this.isMobile) return;
    this.isHovering = false;
    if (!this.detailOpen && !this.hasFocus) {
      this.scheduleResume(this.RESUME_DELAY);
    }
  }

  // === Interactions clavier ===

  protected onFocusIn(): void {
    if (this.prefersReducedMotion) return;
    this.hasFocus = true;
    this.pause();
  }

  protected onFocusOut(): void {
    if (this.prefersReducedMotion) return;
    this.hasFocus = false;
    if (!this.detailOpen && !this.isHovering) {
      this.scheduleResume(this.RESUME_DELAY);
    }
  }

  // === Interactions mobile ===

  protected onTouchStart(): void {
    if (this.prefersReducedMotion || !this.isMobile) return;
    this.lastTouchTime = Date.now();
    this.pause();
    this.scheduleMobileResume();
  }

  private scheduleMobileResume(): void {
    clearTimeout(this.resumeTimer);
    this.resumeTimer = setTimeout(() => {
      if (!this.detailOpen) {
        this.resume();
      }
    }, this.MOBILE_RESUME_DELAY);
  }

  // === Sélection d'une famille ===

  protected select(id: Family['id']): void {
    this.selected.set(id);
    this.pause();
    // Sur mobile, programmer la reprise
    if (this.isMobile) {
      this.scheduleMobileResume();
    }
  }

  // === Gestion du détail (pour extension future) ===

  /** Appelé quand un détail s'ouvre (ex: modal, popover). */
  public openDetail(): void {
    this.detailOpen = true;
    this.pause();
  }

  /** Appelé quand le détail se ferme. */
  public closeDetail(): void {
    this.detailOpen = false;
    if (!this.isHovering && !this.hasFocus) {
      this.scheduleResume(this.RESUME_DELAY);
    }
  }

  // === Contrôle du défilement ===

  private onVisibilityChange = (): void => {
    this.isTabActive = document.visibilityState === 'visible';
    this.updateAutoPlay();
  };

  private updateAutoPlay(): void {
    if (this.shouldAutoPlay()) {
      this.resume();
    } else {
      this.pause();
    }
  }

  private shouldAutoPlay(): boolean {
    return (
      !this.prefersReducedMotion &&
      this.isVisible &&
      this.isTabActive &&
      !this.isHovering &&
      !this.hasFocus &&
      !this.detailOpen
    );
  }

  private pause(): void {
    clearTimeout(this.timer);
    clearTimeout(this.resumeTimer);
  }

  private resume(): void {
    if (!this.shouldAutoPlay()) return;
    clearTimeout(this.timer);
    this.timer = setTimeout(() => this.next(), this.DELAY);
  }

  private scheduleResume(delay: number): void {
    clearTimeout(this.resumeTimer);
    this.resumeTimer = setTimeout(() => {
      if (this.shouldAutoPlay()) {
        this.resume();
      }
    }, delay);
  }

  private next(): void {
    if (!this.shouldAutoPlay()) return;

    // Changer la famille - la transition CSS fait le reste
    const ids = this.families.map((f) => f.id);
    const current = ids.indexOf(this.selected());
    const nextIndex = (current + 1) % ids.length;
    this.selected.set(ids[nextIndex]);

    // Programmer le prochain changement
    this.timer = setTimeout(() => this.next(), this.DELAY);
  }

  private clearTimers(): void {
    clearTimeout(this.timer);
    clearTimeout(this.resumeTimer);
  }
}
