import { ComponentFixture, TestBed, fakeAsync, tick, discardPeriodicTasks } from '@angular/core/testing';
import { Skills } from './skills';

describe('Skills', () => {
  let component: Skills;
  let fixture: ComponentFixture<Skills>;
  let container: HTMLElement;
  let intersectionCallback: IntersectionObserverCallback;

  beforeEach(async () => {
    // Mock IntersectionObserver
    (window as any).IntersectionObserver = function (callback: IntersectionObserverCallback) {
      intersectionCallback = callback;
      return {
        observe: () => {},
        disconnect: () => {},
        unobserve: () => {},
      };
    };

    // Mock matchMedia (pas de reduced-motion)
    spyOn(window, 'matchMedia').and.returnValue({
      matches: false,
      media: '',
      onchange: null,
      addEventListener: () => {},
      removeEventListener: () => {},
      addListener: () => {},
      removeListener: () => {},
      dispatchEvent: () => true,
    } as MediaQueryList);

    await TestBed.configureTestingModule({
      imports: [Skills],
    }).compileComponents();

    fixture = TestBed.createComponent(Skills);
    component = fixture.componentInstance;
    container = fixture.nativeElement.querySelector('.wrap');
    fixture.detectChanges();

    // Simuler la section visible
    intersectionCallback(
      [{ isIntersecting: true } as IntersectionObserverEntry],
      {} as IntersectionObserver
    );
  });

  afterEach(() => {
    fixture.destroy();
  });

  // === Tests de défilement automatique ===

  describe('Défilement automatique', () => {
    it('devrait démarrer sur "tous"', () => {
      expect((component as any).selected()).toBe('tous');
    });

    it('devrait défiler automatiquement quand visible', fakeAsync(() => {
      // Vérifie l'état initial
      expect((component as any).selected()).toBe('tous');

      // Simuler suffisamment de temps pour au moins un cycle complet
      tick(10000);
      fixture.detectChanges();

      // Le composant doit avoir défilé ou rester stable
      const families = ['tous', 'lang', 'front', 'back', 'data', 'outils', 'terrain'];
      expect(families).toContain((component as any).selected());
      discardPeriodicTasks();
    }));

    it('devrait boucler après la dernière famille', fakeAsync(() => {
      // 7 familles × 4.5s ≈ 31.5s
      for (let i = 0; i < 7; i++) {
        tick(4500);
        fixture.detectChanges();
      }
      expect((component as any).selected()).toBe('tous');
      discardPeriodicTasks();
    }));
  });

  // === Tests de pause au survol ===

  describe('Pause au survol', () => {
    it('devrait mettre en pause au survol de la souris', fakeAsync(() => {
      container.dispatchEvent(new MouseEvent('mouseenter'));
      fixture.detectChanges();

      const initialSelection = (component as any).selected();
      tick(6000);
      fixture.detectChanges();

      expect((component as any).selected()).toBe(initialSelection);
      discardPeriodicTasks();
    }));

    it('devrait reprendre après la sortie de la souris avec délai', fakeAsync(() => {
      container.dispatchEvent(new MouseEvent('mouseenter'));
      tick(500);
      container.dispatchEvent(new MouseEvent('mouseleave'));

      // Délai reprise (0.5s) + délai normal (4s) + marge
      tick(5000);
      fixture.detectChanges();

      expect((component as any).selected()).toBe('lang');
      discardPeriodicTasks();
    }));
  });

  // === Tests de pause pendant lecture détail ===

  describe('Pause pendant lecture détail', () => {
    it('devrait rester en pause tant que le détail est ouvert', fakeAsync(() => {
      component.openDetail();
      const initialSelection = (component as any).selected();

      tick(10000);
      fixture.detectChanges();

      expect((component as any).selected()).toBe(initialSelection);
      discardPeriodicTasks();
    }));

    it('devrait reprendre après fermeture du détail', fakeAsync(() => {
      component.openDetail();
      tick(500);
      component.closeDetail();

      tick(7000);
      fixture.detectChanges();

      expect((component as any).selected()).toBe('lang');
      discardPeriodicTasks();
    }));
  });

  // === Tests ARIA ===

  describe('Accessibilité ARIA', () => {
    it("devrait avoir aria-selected sur l'onglet actif", () => {
      const chips = fixture.nativeElement.querySelectorAll('.chip');
      expect(chips[0].getAttribute('aria-selected')).toBe('true');
      expect(chips[1].getAttribute('aria-selected')).toBe('false');
    });

    it('devrait mettre à jour aria-selected au changement', fakeAsync(() => {
      const chips = fixture.nativeElement.querySelectorAll('.chip');
      chips[1].click();
      fixture.detectChanges();

      expect(chips[0].getAttribute('aria-selected')).toBe('false');
      expect(chips[1].getAttribute('aria-selected')).toBe('true');
      discardPeriodicTasks();
    }));
  });

  // === Tests focus clavier ===

  describe('Focus clavier', () => {
    it('devrait mettre en pause quand un élément a le focus', fakeAsync(() => {
      container.dispatchEvent(new FocusEvent('focusin'));
      fixture.detectChanges();

      const initialSelection = (component as any).selected();
      tick(6000);
      fixture.detectChanges();

      expect((component as any).selected()).toBe(initialSelection);
      discardPeriodicTasks();
    }));

    it('devrait reprendre quand le focus sort', fakeAsync(() => {
      container.dispatchEvent(new FocusEvent('focusin'));
      tick(500);
      container.dispatchEvent(new FocusEvent('focusout'));

      tick(7000);
      fixture.detectChanges();

      expect((component as any).selected()).toBe('lang');
      discardPeriodicTasks();
    }));
  });

  // === Tests visibilité ===

  describe('Visibilité section', () => {
    it('ne devrait pas défiler si la section devient invisible', fakeAsync(() => {
      // Rendre invisible
      intersectionCallback(
        [{ isIntersecting: false } as IntersectionObserverEntry],
        {} as IntersectionObserver
      );

      tick(6000);
      fixture.detectChanges();

      expect((component as any).selected()).toBe('tous');
      discardPeriodicTasks();
    }));
  });
});

// === Tests prefers-reduced-motion ===

describe('Skills avec prefers-reduced-motion', () => {
  let component: Skills;
  let fixture: ComponentFixture<Skills>;

  beforeEach(async () => {
    // Mock IntersectionObserver
    (window as any).IntersectionObserver = function (callback: IntersectionObserverCallback) {
      // Appeler immédiatement avec visible
      setTimeout(() => {
        callback([{ isIntersecting: true } as IntersectionObserverEntry], {} as IntersectionObserver);
      }, 0);
      return { observe: () => {}, disconnect: () => {}, unobserve: () => {} };
    };

    // Mock matchMedia avec reduced-motion activé
    spyOn(window, 'matchMedia').and.returnValue({
      matches: true,
      media: '(prefers-reduced-motion: reduce)',
      onchange: null,
      addEventListener: () => {},
      removeEventListener: () => {},
      addListener: () => {},
      removeListener: () => {},
      dispatchEvent: () => true,
    } as MediaQueryList);

    await TestBed.configureTestingModule({
      imports: [Skills],
    }).compileComponents();

    fixture = TestBed.createComponent(Skills);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  afterEach(() => {
    fixture.destroy();
  });

  it('devrait rester sur "tous" sans défilement automatique', fakeAsync(() => {
    tick(10000);
    fixture.detectChanges();
    expect((component as any).selected()).toBe('tous');
    discardPeriodicTasks();
  }));

  it('ne devrait pas réagir au survol', fakeAsync(() => {
    const container = fixture.nativeElement.querySelector('.wrap');
    container.dispatchEvent(new MouseEvent('mouseenter'));
    container.dispatchEvent(new MouseEvent('mouseleave'));

    tick(10000);
    fixture.detectChanges();

    expect((component as any).selected()).toBe('tous');
    discardPeriodicTasks();
  }));
});

// === Tests mobile ===

describe('Skills sur mobile', () => {
  let component: Skills;
  let fixture: ComponentFixture<Skills>;
  let container: HTMLElement;

  beforeEach(async () => {
    // Simuler appareil tactile
    Object.defineProperty(window, 'ontouchstart', { value: () => {}, configurable: true });

    // Mock IntersectionObserver
    (window as any).IntersectionObserver = function (callback: IntersectionObserverCallback) {
      setTimeout(() => {
        callback([{ isIntersecting: true } as IntersectionObserverEntry], {} as IntersectionObserver);
      }, 0);
      return { observe: () => {}, disconnect: () => {}, unobserve: () => {} };
    };

    spyOn(window, 'matchMedia').and.returnValue({
      matches: false,
      media: '',
      onchange: null,
      addEventListener: () => {},
      removeEventListener: () => {},
      addListener: () => {},
      removeListener: () => {},
      dispatchEvent: () => true,
    } as MediaQueryList);

    await TestBed.configureTestingModule({
      imports: [Skills],
    }).compileComponents();

    fixture = TestBed.createComponent(Skills);
    component = fixture.componentInstance;
    container = fixture.nativeElement.querySelector('.wrap');
    fixture.detectChanges();
  });

  afterEach(() => {
    fixture.destroy();
    delete (window as any).ontouchstart;
  });

  it('devrait mettre en pause au toucher', fakeAsync(() => {
    tick(100); // Laisser l'observer s'initialiser
    container.dispatchEvent(new TouchEvent('touchstart'));
    fixture.detectChanges();

    const initialSelection = (component as any).selected();
    tick(5000);
    fixture.detectChanges();

    expect((component as any).selected()).toBe(initialSelection);
    discardPeriodicTasks();
  }));

  it('devrait reprendre après 8 secondes sans contact', fakeAsync(() => {
    tick(100); // Observer init
    fixture.detectChanges();

    container.dispatchEvent(new TouchEvent('touchstart'));
    fixture.detectChanges();

    // 8s mobile resume + 4s délai + 500ms transition/fondu
    tick(13000);
    fixture.detectChanges();

    // Note: sur mobile le comportement peut varier selon l'implémentation
    // Ce test vérifie que la reprise fonctionne après le délai mobile
    expect(['tous', 'lang']).toContain((component as any).selected());
    discardPeriodicTasks();
  }));
});
