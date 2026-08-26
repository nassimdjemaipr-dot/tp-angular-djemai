import { Component, OnDestroy, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { MAX_STAT_VALUE, PokemonDetail as PokemonDetailModel } from '../../models/pokemon.model';
import { PokemonService } from '../../services/pokemon.service';

@Component({
  imports: [],
  selector: 'app-pokemon-detail',
  styleUrl: './pokemon-detail.css',
  templateUrl: './pokemon-detail.html',
})
export class PokemonDetail implements OnInit, OnDestroy {
  private readonly pokemonService = inject(PokemonService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly subscriptions = new Subscription();

  readonly pokemon = signal<PokemonDetailModel | null>(null);
  readonly isLoading = signal(true);
  readonly errorMessage = signal('');

  readonly maxStatValue = MAX_STAT_VALUE;

  ngOnInit(): void {
    this.subscriptions.add(
      this.route.paramMap.subscribe((params) => {
        const id = params.get('id');

        if (id) {
          this.loadPokemon(id);
        }
      }),
    );
  }

  ngOnDestroy(): void {
    this.subscriptions.unsubscribe();
  }

  goBack(): void {
    this.router.navigate(['/']);
  }

  statPercentage(value: number): number {
    return (value / this.maxStatValue) * 100;
  }

  private loadPokemon(idOrName: string): void {
    this.isLoading.set(true);
    this.errorMessage.set('');

    this.subscriptions.add(
      this.pokemonService.getPokemonDetail(idOrName).subscribe({
        next: (pokemon) => {
          this.pokemon.set(pokemon);
          this.isLoading.set(false);
        },
        error: () => {
          this.errorMessage.set('Ce Pokemon est introuvable.');
          this.isLoading.set(false);
        },
      }),
    );
  }
}
