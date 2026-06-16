import { Component, inject } from '@angular/core';
import { HoennService } from '../services/hoenn';
import { LeaderInfo } from '../leader-info/leader-info';
import { PokemonService } from '../services/pokemon';
import { PokemonCard } from '../pokemon-card/pokemon-card';

@Component({
  selector: 'app-hoenn-region',
  standalone: true,
  imports: [LeaderInfo, PokemonCard],
  templateUrl: './hoenn-region.html',
  styleUrl: './hoenn-region.css',
})
export class HoennRegion {
  selectedMotto = '';
  hoennService = inject(HoennService)
  onReceiveMotto(motto: string) {
    this.selectedMotto = motto;
  }

  pokemonService = inject(PokemonService);
}
