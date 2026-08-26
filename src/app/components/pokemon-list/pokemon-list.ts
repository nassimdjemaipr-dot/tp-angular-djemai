import { Component, OnDestroy, OnInit, computed, inject, signal } from '@angular/core';
import { Subject, Subscription, debounceTime, distinctUntilChanged } from 'rxjs';
import { Pokemon } from '../../models/pokemon.model';
import { PokemonService } from '../../services/pokemon.service';
import { PokemonCard } from '../pokemon-card/pokemon-card';

@Component({
  imports: [PokemonCard],
  selector: 'app-pokemon-list',
  styleUrl: './pokemon-list.css',
  templateUrl: './pokemon-list.html',
})
export class PokemonList implements OnInit, OnDestroy {
  private readonly pokemonService = inject(PokemonService);
  private readonly subscriptions = new Subscription();
  private readonly searchInput$ = new Subject<string>();

  readonly pokemons = signal<Pokemon[]>([]);
  readonly searchTerm = signal('');

  readonly filteredPokemons = computed(() => {
    const term = this.searchTerm().toLowerCase().trim();

    if (!term) {
      return this.pokemons();
    }

    return this.pokemons().filter((pokemon) => pokemon.name.toLowerCase().includes(term));
  });

  ngOnInit(): void {
    this.subscriptions.add(
      this.pokemonService.getPokemonList().subscribe((pokemons) => {
        this.pokemons.set(pokemons);
      }),
    );

    this.subscriptions.add(
      this.searchInput$
        .pipe(debounceTime(300), distinctUntilChanged())
        .subscribe((term) => this.searchTerm.set(term)),
    );
  }

  ngOnDestroy(): void {
    this.subscriptions.unsubscribe();
  }

  onSearchChange(value: string): void {
    this.searchInput$.next(value);
  }
}
