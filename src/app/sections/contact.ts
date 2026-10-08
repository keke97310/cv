import { ChangeDetectionStrategy, Component } from '@angular/core';
import { EMAIL } from '../data';

@Component({
  selector: 'app-contact',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="wrap">
      <h2>On en <em class="s">parle ?</em></h2>
      <p>Un projet d'application, un poste, une question sur l'un de mes outils : écris-moi, je réponds vite.</p>
      <a [href]="'mailto:' + email">{{ email }}</a>
    </div>
  `,
  styles: `
    :host { display: block; padding: 96px 0 70px; border-top: 1px solid var(--line); }
    h2 { font-size: clamp(2.6rem, 8vw, 5.4rem); line-height: 0.95; letter-spacing: -0.045em; }
    p { margin-top: 18px; color: var(--muted); max-width: 32em; }
    a {
      display: inline-block; margin-top: 26px; font-size: clamp(1.05rem, 3.4vw, 1.7rem); font-weight: 500;
      text-underline-offset: 6px; text-decoration-color: var(--amber); text-decoration-thickness: 3px;
      word-break: break-all;
    }
  `,
})
export class Contact {
  protected readonly email = EMAIL;
}
