// =====================================================================
// Modeles utilises par l'APPLICATION.
//
// Volontairement distincts des reponses brutes de l'API : les composants
// manipulent ces objets-la, jamais le JSON de PokeAPI. Si l'API change sa
// structure, seul le service est a adapter, pas les composants.
// =====================================================================

/** Un Pokemon tel qu'affiche dans la liste (consigne 1). */
export interface Pokemon {
  id: number;
  name: string;
  /** Deja construite par le service, prete a poser dans un <img src>. */
  imageUrl: string;
}

/** Une statistique de base, mise a plat depuis la structure imbriquee de l'API. */
export interface PokemonStat {
  /** Ex. "hp", "attack", "speed". */
  name: string;
  /** Valeur de 1 a 255. */
  value: number;
}

/** Un Pokemon avec son detail complet (bonus : page de detail). */
export interface PokemonDetail extends Pokemon {
  types: string[];
  stats: PokemonStat[];
}

/**
 * Valeur maximale theorique d'une statistique Pokemon.
 * Sert a calculer la largeur des barres en pourcentage : (value / 255) * 100.
 */
export const MAX_STAT_VALUE = 255;
