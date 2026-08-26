import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, map } from 'rxjs';
import {
  PokeApiListItem,
  PokeApiListResponse,
  PokeApiPokemonDetail,
} from '../models/pokeapi.model';
import { Pokemon, PokemonDetail } from '../models/pokemon.model';

@Injectable({ providedIn: 'root' })
export class PokemonService {
  private readonly http = inject(HttpClient);

  private readonly apiUrl = 'https://pokeapi.co/api/v2/pokemon';
  private readonly spriteUrl =
    'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon';

  getPokemonList(limit = 20): Observable<Pokemon[]> {
    return this.http
      .get<PokeApiListResponse>(`${this.apiUrl}?limit=${limit}`)
      .pipe(map((response) => response.results.map((item) => this.toPokemon(item))));
  }

  getPokemonDetail(idOrName: string | number): Observable<PokemonDetail> {
    return this.http
      .get<PokeApiPokemonDetail>(`${this.apiUrl}/${idOrName}`)
      .pipe(map((detail) => this.toPokemonDetail(detail)));
  }

  private toPokemon(item: PokeApiListItem): Pokemon {
    const id = this.extractIdFromUrl(item.url);

    return {
      id,
      name: item.name,
      imageUrl: this.buildSpriteUrl(id),
    };
  }

  private toPokemonDetail(detail: PokeApiPokemonDetail): PokemonDetail {
    return {
      id: detail.id,
      name: detail.name,
      imageUrl:
        detail.sprites.other['official-artwork'].front_default ??
        this.buildSpriteUrl(detail.id),
      types: detail.types.map((entry) => entry.type.name),
      stats: detail.stats.map((entry) => ({
        name: entry.stat.name,
        value: entry.base_stat,
      })),
    };
  }

  private extractIdFromUrl(url: string): number {
    const segments = url.split('/').filter(Boolean);
    return Number(segments[segments.length - 1]);
  }

  private buildSpriteUrl(id: number): string {
    return `${this.spriteUrl}/${id}.png`;
  }
}
