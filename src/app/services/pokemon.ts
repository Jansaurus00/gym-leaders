import { Injectable, signal, computed } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class PokemonService {
  kantoPokemon = signal([
    { name: 'Blastoise', type: 'Water', heldItem: 'Sea Incense', description: 'A brutal Pokemon with pressurized water jets on its shell. They are used for high speed tackles.'},
    { name: 'Jolteon', type: 'Electric', heldItem: 'Light Ball', description: 'A friendly puppy-like, electric-type Pokemon.'},
    { name: 'Arcanine', type: 'Fire', heldItem: 'Nature Jolly', description: 'A fire-type Pokemon that has been admired since the past for its beauty. It runs agilely as if on wings.'},
    { name: 'Scyther', type: 'Bug Flying', heldItem: 'Fury Cutter', description: 'A Pokemon that leaps out of tall grass and slices prey with its scythes. The movement looks like that of a ninja'},
    { name: 'Gyarados', type: 'Water Flying', heldItem: 'Wacan Berry', description: 'Gyarados is a serpentine, dragon-like Pokémon. It’s mostly blue, and has a long body and gaping mouth full of sharp teeth.'},
    { name: 'Mewtwo', type: 'Psychic', heldItem: 'Mind Plate', description: 'An artificial Pokemon was created by a scientist after years of horrific gene splicing and DNA engineering experiments.'}
  ]);

  johtoPokemon = signal([
    { name: 'Typhlosion', type: 'Fire', heldItem: 'Charcoal', description: 'A Pokemon that if its rage peaks, it becomes so hot that anything that touches it will instantly go up in flames.'},
    { name: 'Sandslash', type: 'Ground', heldItem: 'Earth Plate', description: 'Curls up into a spiny ball when threatened. It can roll while curled up to attack or escape.'},
    { name: 'Machamp', type: 'Fighting', heldItem: 'Black Belt', description: 'Using its heavy muscles, it throws powerful punches that can send the victim clear over the horizon.'},
    { name: 'Arbok', type: 'Poison', heldItem: 'Poison Barb', description: 'It is rumored that the ferocious warning markings on its belly differ from area to area.'},
    { name: 'Tyranitar', type: 'Rock Dark', heldItem: 'BlackGlasses', description: 'Extremely strong, it can change the landscape. It has an insolent nature that makes it not care about others.'},
    { name: 'Suicune', type: 'Water', heldItem: 'Mystic Water', description: 'This Pokemon is said to be the reincarnation of north winds, it can instantly purify filthy, murky water.'}
  ]);

  hoennPokemon = signal([
    { name: 'Blaziken', type: 'Fire Fighting', heldItem: 'Charcoal', description: 'A Pokemon that blows out intense flames from its wrists and attacks foes courageously. The stronger the foe, the more intensely this Pokemon’s wrists burn.'},
    { name: 'Glalie', type: 'Ice', heldItem: 'Never-Melt Ice', description: 'A Pokemon that has a body made of rock, which it hardens with an armor of ice. This Pokemon has the ability to freeze moisture in the atmosphere into any shape it desires.'},
    { name: 'Metagross', type: 'Steel Psychic', heldItem: 'Metal Coat', description: 'A Pokemon that is formed by two Metang fusing. Its four brains are said to be superior to a supercomputer.'},
    { name: 'Milotic', type: 'Water', heldItem: 'Mystic Water', description: 'Milotic is said to be the most beautiful of all the Pokemon. It has the power to becalm such emotions as anger and hostility to quell bitter feuding.'},
    { name: 'Groudon', type: 'Ground', heldItem: 'Soft Sand', description: 'He has long been described in mythology as the Pokemon that raised lands and expanded continents. This Pokemon took to sleep after a cataclysmic battle with Kyogre.'},
    { name: 'Rayquaza', type: 'Dragon Flying', heldItem: 'Scope Lens', description: 'This Legendary Pokemon lived for hundreds of millions of years in the earth’s ozone layer, never descending to the ground. This Pokemon appears to feed on water and particles in the atmosphere.'}
  ]);

  items = signal([
    { name: 'Potion', price: 300 },
    { name: 'Super Potion', price: 700 },
    { name: 'Hyper Potion', price: 1200 },
    { name: 'Revive', price: 1500 },
    { name: 'Poke Ball', price: 200 },
    { name: 'Great Ball', price: 600 },
    { name: 'Ultra Ball', price: 1200 },
    { name: 'Antidote', price: 100 },
    { name: 'Escape Rope', price: 550 },
    { name: 'Paralyze Heal', price: 200 }
  ]);

  cart = signal<any[]>([]);

  addToCart(item: any) {
    this.cart.update(cart => [...cart, item]);
  }

  total = computed(() => this.cart().reduce((sum, item) => sum + item.price,0));

  clearCart() {
    this.cart.set([]);
    }
}
