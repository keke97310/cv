import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  OnDestroy,
  signal,
  ViewChild,
} from '@angular/core';
import { BADGE_BACK, FACTS, PITCH_CUES } from '../data';

@Component({
  selector: 'app-hero',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './hero.html',
  styleUrl: './hero.css',
  host: { '[class.speaking]': 'playing()' },
})
export class Hero implements AfterViewInit, OnDestroy {
  @ViewChild('audio') audioRef!: ElementRef<HTMLAudioElement>;

  protected readonly facts = FACTS;
  protected readonly badgeBack = BADGE_BACK;

  protected readonly flipped = signal(false);
  protected readonly playing = signal(false);
  protected readonly caption = signal('');

  private audio: HTMLAudioElement | null = null;

  ngAfterViewInit(): void {
    if (typeof window === 'undefined') return;
    this.audio = this.audioRef?.nativeElement ?? null;
    if (this.audio) {
      this.audio.addEventListener('timeupdate', this.onTimeUpdate);
      this.audio.addEventListener('ended', this.onEnded);
    }
  }

  ngOnDestroy(): void {
    if (this.audio) {
      this.audio.removeEventListener('timeupdate', this.onTimeUpdate);
      this.audio.removeEventListener('ended', this.onEnded);
      this.audio.pause();
    }
  }

  protected flip(): void {
    this.flipped.update((v) => !v);
  }

  protected togglePitch(): void {
    if (!this.audio) return;

    if (this.playing()) {
      this.audio.pause();
      this.playing.set(false);
    } else {
      this.flipped.set(false);
      this.audio.currentTime = 0;
      this.audio.play();
      this.playing.set(true);
    }
  }

  private onTimeUpdate = (): void => {
    if (!this.audio) return;
    const time = this.audio.currentTime;

    // Trouver le sous-titre correspondant au temps actuel
    let currentCaption = '';
    for (const cue of PITCH_CUES) {
      if (time >= cue.start && time < cue.end) {
        currentCaption = cue.text;
        break;
      }
    }
    this.caption.set(currentCaption);
  };

  private onEnded = (): void => {
    this.playing.set(false);
    this.caption.set('');
  };
}
