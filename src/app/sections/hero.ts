import { ChangeDetectionStrategy, Component, OnDestroy, signal } from '@angular/core';
import { BADGE_BACK, FACTS, PITCH, VIDEO_URL } from '../data';

@Component({
  selector: 'app-hero',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './hero.html',
  styleUrl: './hero.css',
  host: { '[class.speaking]': 'speaking()' },
})
export class Hero implements OnDestroy {
  protected readonly facts = FACTS;
  protected readonly badgeBack = BADGE_BACK;
  protected readonly videoUrl = VIDEO_URL;

  protected readonly flipped = signal(false);
  protected readonly speaking = signal(false);
  protected readonly caption = signal('');

  private timer: ReturnType<typeof setTimeout> | undefined;

  protected flip(): void {
    this.flipped.update((value) => !value);
  }

  protected togglePitch(): void {
    if (this.speaking()) {
      this.stop();
      return;
    }
    this.flipped.set(false);
    this.speaking.set(true);
    this.synth()?.cancel();
    this.say(0);
  }

  ngOnDestroy(): void {
    this.stop();
  }

  /** La synthèse vocale n'existe que dans le navigateur (pas pendant le pré-rendu). */
  private synth(): SpeechSynthesis | null {
    return typeof window !== 'undefined' && 'speechSynthesis' in window ? window.speechSynthesis : null;
  }

  private stop(): void {
    clearTimeout(this.timer);
    this.synth()?.cancel();
    this.speaking.set(false);
    this.caption.set('');
  }

  private say(index: number): void {
    if (!this.speaking()) return;
    if (index >= PITCH.length) {
      this.timer = setTimeout(() => this.stop(), 1200);
      return;
    }
    const text = PITCH[index];
    this.caption.set(text);

    const synth = this.synth();
    if (!synth) {
      // Pas de voix disponible : les sous-titres défilent quand même.
      this.timer = setTimeout(() => this.say(index + 1), 900 + text.length * 55);
      return;
    }

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'fr-FR';
    utterance.pitch = 0.9;
    const french = synth.getVoices().filter((voice) => voice.lang.toLowerCase().startsWith('fr'));
    const voice = french.find((v) => /thomas|daniel|henri|paul|male|homme/i.test(v.name)) ?? french[0];
    if (voice) utterance.voice = voice;

    let done = false;
    const next = () => {
      if (done) return;
      done = true;
      clearTimeout(this.timer);
      this.say(index + 1);
    };
    utterance.onend = next;
    utterance.onerror = next;
    // Garde-fou si la voix ne démarre jamais.
    this.timer = setTimeout(next, 4000 + text.length * 110);
    synth.speak(utterance);
  }
}
