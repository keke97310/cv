import { ChangeDetectionStrategy, Component, ElementRef, afterNextRender, inject, signal } from '@angular/core';
import { SECTIONS } from './data';
import { Hero } from './sections/hero';
import { Skills } from './sections/skills';
import { Projects } from './sections/projects';
import { Timeline } from './sections/timeline';
import { Education } from './sections/education';
import { Contact } from './sections/contact';

@Component({
  selector: 'app-root',
  imports: [Hero, Skills, Projects, Timeline, Education, Contact],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly sections = SECTIONS;
  protected readonly active = signal<string>(SECTIONS[0].id);
  private readonly host: ElementRef<HTMLElement> = inject(ElementRef);

  constructor() {
    // Uniquement dans le navigateur : surligne dans le menu la section visible à l'écran.
    afterNextRender(() => {
      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) this.active.set(entry.target.id);
          }
        },
        { rootMargin: '-40% 0px -55% 0px' },
      );
      this.host.nativeElement.querySelectorAll('main > [id]').forEach((el) => observer.observe(el));
    });
  }
}
