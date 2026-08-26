// =====================================================================
// Formes BRUTES renvoyees par PokeAPI.
// Verifiees par un appel reel a l'API, pas devinees.
//
// On ne declare que les champs reellement utilises : TypeScript ignore
// simplement les champs recus en trop (abilities, moves, game_indices...).
// =====================================================================

/** Motif recurrent dans PokeAPI : une reference nommee vers une autre ressource. */
export interface PokeApiNamedResource {
  name: string;
  url: string;
}

/** Une entree de `results` dans la reponse liste. Ne contient PAS d'image. */
export interface PokeApiListItem {
  name: string;
  /** Ex. "https://pokeapi.co/api/v2/pokemon/1/" — l'id est le dernier segment. */
  url: string;
}

/** Reponse de GET /pokemon?limit=20 */
export interface PokeApiListResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: PokeApiListItem[];
}

/** Une entree de `types` dans la reponse detail. */
export interface PokeApiTypeSlot {
  slot: number;
  type: PokeApiNamedResource;
}

/** Une entree de `stats` dans la reponse detail. */
export interface PokeApiStatSlot {
  /** Valeur de la statistique, de 1 a 255. */
  base_stat: number;
  effort: number;
  /** stat.name vaut "hp", "attack", "defense", "special-attack", "special-defense" ou "speed". */
  stat: PokeApiNamedResource;
}

/**
 * Sprites. L'objet complet contient des dizaines de variantes par generation ;
 * on ne declare que les deux dont on se sert.
 */
export interface PokeApiSprites {
  front_default: string | null;
  other: {
    /** Le tiret impose les guillemets : ce n'est pas un identifiant TypeScript valide. */
    'official-artwork': {
      front_default: string | null;
    };
  };
}

/** Reponse de GET /pokemon/{nom-ou-id} */
export interface PokeApiPokemonDetail {
  id: number;
  name: string;
  sprites: PokeApiSprites;
  types: PokeApiTypeSlot[];
  stats: PokeApiStatSlot[];
}
