export interface Pokemon {
  id: number;
  name: string;
  imageUrl: string;
}

export interface PokemonStat {
  name: string;
  value: number;
}

export interface PokemonDetail extends Pokemon {
  types: string[];
  stats: PokemonStat[];
}

export const MAX_STAT_VALUE = 255;
