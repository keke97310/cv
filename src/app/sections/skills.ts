import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { FAMILIES, Family, SKILLS } from '../data';

@Component({
  selector: 'app-skills',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="wrap">
      <h2>Mon tableau <em class="s">périodique.</em></h2>
      <p class="intro">
        Six familles d'éléments. Choisis-en une pour l'allumer. La dernière ne s'apprend pas en formation.
      </p>
      <div class="chips" role="group" aria-label="Filtrer par famille">
        @for (family of families; track family.id) {
          <button class="chip" type="button" [attr.aria-pressed]="selected() === family.id" (click)="selected.set(family.id)">
            {{ family.label }}
          </button>
        }
      </div>
      <div class="table">
        @for (skill of skills; track skill.name; let i = $index) {
          <div class="tile" [class.terrain]="skill.family === 'terrain'" [class.off]="selected() !== 'tous' && selected() !== skill.family">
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
    }
    .chip[aria-pressed="true"] { background: var(--forest); color: var(--on-forest); }
    .table { margin-top: 24px; display: grid; grid-template-columns: repeat(auto-fill, minmax(92px, 1fr)); gap: 8px; }
    .tile {
      aspect-ratio: 1; border-radius: 12px; padding: 9px 10px; display: flex; flex-direction: column;
      justify-content: space-between; background: var(--forest); color: var(--on-forest);
      transition: opacity 0.25s, transform 0.25s;
    }
    .tile small { font-size: 10px; opacity: 0.65; }
    .tile b { font-size: 1.75rem; letter-spacing: -0.04em; line-height: 1; }
    .tile span { font-size: 11px; line-height: 1.15; opacity: 0.85; }
    .tile.terrain { background: var(--amber); color: var(--amber-ink); }
    .tile.off { opacity: 0.16; transform: scale(0.96); }
  `,
})
export class Skills {
  protected readonly families = FAMILIES;
  protected readonly skills = SKILLS;
  protected readonly selected = signal<Family['id']>('tous');
}
