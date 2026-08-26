import { Component, OnInit, inject, signal } from '@angular/core';
import { Pokemon } from '../../models/pokemon.model';
import { PokemonService } from '../../services/pokemon.service';
import { PokemonCard } from '../pokemon-card/pokemon-card';

@Component({
  imports: [PokemonCard],
  selector: 'app-pokemon-list',
  styleUrl: './pokemon-list.css',
  templateUrl: './pokemon-list.html',
})
export class PokemonList implements OnInit {
  private readonly pokemonService = inject(PokemonService);

  readonly pokemons = signal<Pokemon[]>([]);

  ngOnInit(): void {
    this.pokemonService.getPokemonList().subscribe((pokemons) => {
      this.pokemons.set(pokemons);
    });
  }
}
