import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DIPLOMAS } from '../data';

@Component({
  selector: 'app-education',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="wrap">
      <h2>Toujours en train <em class="s">d'apprendre.</em></h2>
      <ul>
        @for (diploma of diplomas; track diploma.title) {
          <li>
            <b>{{ diploma.title }}</b>
            <p>{{ diploma.text }}</p>
          </li>
        }
      </ul>
    </div>
  `,
  styles: `
    ul { margin-top: 30px; display: grid; gap: 12px; }
    li { padding: 22px; border-radius: 16px; background: var(--card); border: 1px solid var(--line); }
    b { font-size: 1.15rem; letter-spacing: -0.02em; }
    p { color: var(--muted); font-size: 15px; margin-top: 4px; }
    @media (min-width: 800px) { ul { grid-template-columns: 1.4fr 1fr 1fr; } }
  `,
})
export class Education {
  protected readonly diplomas = DIPLOMAS;
}
