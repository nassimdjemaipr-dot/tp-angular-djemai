# TP Angular — DJEMAI Nassim

TP noté du module **Angular et communication vers une API**.

## Contexte

- **Formation** : Concepteur Développeur d'Applications (CDA)
- **Module** : Angular et communication vers une API
- **Auteur** : DJEMAI Nassim

## Environnement

| Outil | Version |
|---|---|
| Angular CLI | 22.1.5 |
| Node.js | 24.15.0 |
| npm | 11.12.1 |

## Installation

```bash
npm install
```

## Lancer l'application

```bash
ng serve
```

L'application est disponible sur http://localhost:4200

## Compiler pour la production

```bash
ng build
```

## Structure du projet

```
src/app/
├── components/     un sous-dossier par composant
├── services/       logique métier et accès aux données (API)
├── models/         interfaces TypeScript décrivant les données
└── app.ts          composant racine
```

## Notions couvertes

- Composants et architecture en arbre
- Communication parent → enfant (`@Input` / `input()`)
- Communication enfant → parent (`@Output` / `output()`)
- Cycle de vie des composants
- Directives de flux `@for` / `@if` / `@empty`
- Formulaires et liaison de données (`[(ngModel)]`)
- Services et injection de dépendances
- Communication avec une API (`HttpClient`)
