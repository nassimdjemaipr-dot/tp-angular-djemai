# Pokedex — Angular & PokeAPI

TD individuel du module **Angular et communication vers une API**.

**Auteur : DJEMAI Nassim**

## Description

Application Angular qui liste des Pokémon récupérés depuis l'API publique
[PokeAPI](https://pokeapi.co) et permet de les filtrer par nom en direct
pendant la saisie.

Les appels réseau sont isolés dans un service dédié : aucun composant
n'appelle `HttpClient` directement. Les données reçues de l'API sont
typées par des interfaces TypeScript.

## Prérequis

| Outil | Version utilisée |
|---|---|
| Node.js | 24.15.0 |
| npm | 11.12.1 |
| Angular CLI | 22.1.5 |

## Installation

```bash
npm install
```

## Lancer l'application

```bash
ng serve
```

L'application est accessible sur **http://localhost:4200**

## Compiler pour la production

```bash
ng build
```

## Architecture

```
src/app/
├── components/     un sous-dossier par composant d'affichage
├── services/       appels HTTP vers PokeAPI
├── models/         interfaces TypeScript des données reçues
├── app.config.ts   configuration (provideHttpClient, provideRouter)
└── app.ts          composant racine
```

La séparation suit une règle simple : le **service** parle à l'API, les
**composants** affichent, les **modèles** décrivent la forme des données.

## API utilisée

| Usage | Endpoint |
|---|---|
| Liste des Pokémon | `https://pokeapi.co/api/v2/pokemon?limit=20` |
| Détail d'un Pokémon | `https://pokeapi.co/api/v2/pokemon/{nom-ou-id}` |

PokeAPI est gratuite et ne nécessite aucune clé d'API. Elle est en lecture
seule : seules les requêtes `GET` sont possibles.

## Choix techniques

*(section complétée au fil de l'avancement)*

- **Images sans requêtes supplémentaires** — l'endpoint liste ne renvoie pas
  d'image. Plutôt que de faire 20 appels de détail supplémentaires, l'identifiant
  est extrait de l'URL renvoyée par la liste, puis injecté dans l'URL prévisible
  des sprites du dépôt officiel PokeAPI. Un seul appel HTTP suffit donc pour
  afficher toute la liste avec ses images.

- **Signals plutôt que propriétés simples** — le projet fonctionne en mode
  *zoneless* (Angular ne dépend plus de `zone.js` par défaut). Une affectation
  classique après une requête HTTP ne déclenche donc plus le rafraîchissement de
  l'affichage. Toute donnée lue dans le template est déclarée avec `signal()` et
  mise à jour avec `.set()`.

## Difficultés rencontrées

*(section complétée au fil de l'avancement)*
