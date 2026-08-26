import { Component, OnDestroy, OnInit, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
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
  private readonly router = inject(Router);
  private readonly subscriptions = new Subscription();
  private readonly searchInput$ = new Subject<string>();

  readonly pokemons = signal<Pokemon[]>([]);
  readonly searchTerm = signal('');
  readonly isLoading = signal(true);
  readonly errorMessage = signal('');

  readonly filteredPokemons = computed(() => {
    const term = this.searchTerm().toLowerCase().trim();

    if (!term) {
      return this.pokemons();
    }

    return this.pokemons().filter((pokemon) => pokemon.name.toLowerCase().includes(term));
  });

  ngOnInit(): void {
    this.loadPokemons();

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

  onPokemonSelected(id: number): void {
    this.router.navigate(['/pokemon', id]);
  }

  retry(): void {
    this.loadPokemons();
  }

  private loadPokemons(): void {
    this.isLoading.set(true);
    this.errorMessage.set('');

    this.subscriptions.add(
      this.pokemonService.getPokemonList().subscribe({
        next: (pokemons) => {
          this.pokemons.set(pokemons);
          this.isLoading.set(false);
        },
        error: () => {
          this.errorMessage.set(
            "Impossible de contacter PokeAPI. Verifiez votre connexion puis reessayez.",
          );
          this.isLoading.set(false);
        },
      }),
    );
  }
}
