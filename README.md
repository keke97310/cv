# CV de Kevin Achamana

Site CV d'une page, en Angular 20 (composants standalone, signals, pré-rendu statique), sans back-end.

## Lancer en local

```bash
make install
make start
```

Puis ouvrir http://localhost:4200. `make` seul liste toutes les commandes (build, test, clean…).

## Modifier le contenu

Tout le texte (projets, compétences, parcours, présentation parlée) se trouve dans `src/app/data.ts`.
La photo du badge est `public/portrait.jpg`.

## Mise en ligne

Chaque push sur la branche `main` construit le site et le publie sur GitHub Pages
(voir `.github/workflows/deploy.yml`). Adresse : https://keke97310.github.io/cv/

## Organisation

- `src/app/data.ts` : le contenu
- `src/app/app.*` : la coquille (menu, pied de page)
- `src/app/sections/` : une section de la page par composant
- `src/styles.css` : couleurs, typographies et styles partagés
