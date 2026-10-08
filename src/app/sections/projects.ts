import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { PROJECTS } from '../data';

@Component({
  selector: 'app-projects',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="wrap">
      <h2>Ce que j'ai <em class="s">construit.</em></h2>
      <p class="intro">
        Cinq applications pensées et codées par mes soins, des projets menés en équipe et une idée
        d'application travaillée en stage. Ouvre un projet pour voir ce qu'il y a dedans.
      </p>
      <div class="list">
        @for (project of projects; track project.name; let i = $index) {
          <article class="proj" [class.open]="opened() === i">
            <button class="head" type="button" [attr.aria-expanded]="opened() === i" (click)="toggle(i)">
              <span>
                <b>{{ project.name }}</b>
                <span>{{ project.tagline }}</span>
              </span>
              <span class="plus" aria-hidden="true">+</span>
            </button>
            <div class="body">
              <div>
                <div class="content">
                  <p>{{ project.description }}</p>
                  <ul>
                    @for (point of project.points; track point) {
                      <li>{{ point }}</li>
                    }
                  </ul>
                  @if (project.stack.length) {
                    <div class="stack">
                      @for (tech of project.stack; track tech) {
                        <span>{{ tech }}</span>
                      }
                    </div>
                  }
                  @if (project.link; as link) {
                    <a class="link" [href]="link.url" target="_blank" rel="noopener">{{ link.label }}</a>
                  }
                </div>
              </div>
            </div>
          </article>
        }
      </div>
    </div>
  `,
  styles: `
    .list { margin-top: 34px; border-top: 1px solid var(--line); }
    .proj { border-bottom: 1px solid var(--line); }
    .head {
      width: 100%; display: grid; grid-template-columns: 1fr auto; gap: 16px; align-items: center;
      padding: 20px 6px; background: none; border: 0; text-align: left;
    }
    .head b { display: block; font-size: clamp(1.4rem, 3.6vw, 2rem); letter-spacing: -0.03em; line-height: 1.1; }
    .head span span { display: block; font-size: 14px; color: var(--muted); margin-top: 4px; }
    .plus {
      width: 36px; height: 36px; border-radius: 50%; border: 1px solid var(--line);
      display: grid; place-items: center; font-size: 20px; line-height: 1; transition: transform 0.3s;
    }
    .open .plus { transform: rotate(45deg); background: var(--amber); color: var(--amber-ink); border-color: var(--amber); }
    .body { display: grid; grid-template-rows: 0fr; transition: grid-template-rows 0.4s ease; }
    .open .body { grid-template-rows: 1fr; }
    .body > div { overflow: hidden; }
    .content {
      margin: 0 0 22px; padding: 24px; border-radius: 18px; background: var(--forest);
      color: var(--on-forest); display: grid; gap: 20px;
    }
    .content p { max-width: 38em; }
    .content li { position: relative; padding-left: 16px; margin-top: 6px; font-size: 15px; }
    .content li::before {
      content: ""; position: absolute; left: 0; top: 0.62em; width: 6px; height: 6px;
      border-radius: 50%; background: var(--amber);
    }
    .stack { display: flex; flex-wrap: wrap; gap: 6px; }
    .stack span { font-size: 13px; padding: 5px 11px; border-radius: 999px; background: rgba(255, 255, 255, 0.12); }
    .link {
      justify-self: start; font-weight: 500; text-decoration-color: var(--amber);
      text-decoration-thickness: 2px; text-underline-offset: 5px;
    }
    @media (min-width: 800px) {
      .content { grid-template-columns: 1.2fr 1fr; padding: 32px; }
      .stack, .link { grid-column: 1 / -1; }
    }
  `,
})
export class Projects {
  protected readonly projects = PROJECTS;
  /** Index du projet déplié, ou null si tout est replié. */
  protected readonly opened = signal<number | null>(0);

  protected toggle(index: number): void {
    this.opened.update((current) => (current === index ? null : index));
  }
}
