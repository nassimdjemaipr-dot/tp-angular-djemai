import { Component, input, output } from '@angular/core';
import { Pokemon } from '../../models/pokemon.model';

@Component({
  imports: [],
  selector: 'app-pokemon-card',
  styleUrl: './pokemon-card.css',
  templateUrl: './pokemon-card.html',
})
export class PokemonCard {
  pokemon = input.required<Pokemon>();
  pokemonSelected = output<number>();

  onSelect(): void {
    this.pokemonSelected.emit(this.pokemon().id);
  }
}
