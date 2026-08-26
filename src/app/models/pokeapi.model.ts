export interface PokeApiNamedResource {
  name: string;
  url: string;
}

export interface PokeApiListItem {
  name: string;
  url: string;
}

export interface PokeApiListResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: PokeApiListItem[];
}

export interface PokeApiTypeSlot {
  slot: number;
  type: PokeApiNamedResource;
}

export interface PokeApiStatSlot {
  base_stat: number;
  effort: number;
  stat: PokeApiNamedResource;
}

export interface PokeApiSprites {
  front_default: string | null;
  other: {
    'official-artwork': {
      front_default: string | null;
    };
  };
}

export interface PokeApiPokemonDetail {
  id: number;
  name: string;
  sprites: PokeApiSprites;
  types: PokeApiTypeSlot[];
  stats: PokeApiStatSlot[];
}
