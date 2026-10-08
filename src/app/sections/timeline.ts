import { ChangeDetectionStrategy, Component } from '@angular/core';
import { STEPS } from '../data';

@Component({
  selector: 'app-timeline',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="wrap">
      <h2>Deux métiers, <em class="s">un parcours.</em></h2>
      <ol>
        @for (step of steps; track step.period) {
          <li [class.now]="step.current">
            <time>{{ step.period }}</time>
            <b>{{ step.title }}</b>
            <p>{{ step.text }}</p>
          </li>
        }
      </ol>
    </div>
  `,
  styles: `
    ol { margin-top: 34px; }
    li {
      display: grid; grid-template-columns: 1fr; gap: 4px; padding: 20px 0 20px 22px;
      border-left: 2px solid var(--line); position: relative;
    }
    li::before {
      content: ""; position: absolute; left: -7px; top: 27px; width: 12px; height: 12px;
      border-radius: 50%; background: var(--paper); border: 2px solid var(--forest);
    }
    li.now::before { background: var(--amber); border-color: var(--amber); }
    time { font-size: 14px; color: var(--muted); font-variant-numeric: tabular-nums; }
    b { font-size: 1.2rem; letter-spacing: -0.02em; }
    p { color: var(--muted); max-width: 40em; font-size: 15.5px; }
    @media (min-width: 800px) {
      li { grid-template-columns: 150px 1fr; column-gap: 24px; }
      time { grid-row: 1 / 3; padding-top: 3px; }
    }
  `,
})
export class Timeline {
  protected readonly steps = STEPS;
}
