import { Component, inject, signal } from '@angular/core';
import { CarteEvenement } from '../../composants/carte-evenement/carte-evenement';
import { Evenements } from '../../services/evenements';

@Component({
  selector: 'app-liste',
  imports: [CarteEvenement],
  templateUrl: './liste.html',
  styleUrl: './liste.css',
})
export class Liste {
  private readonly service = inject(Evenements);
  readonly evenements = this.service.liste;
  readonly favoris = signal<number[]>([]);

  ajouterFavori(id: number): void {
    if (!this.favoris().includes(id)) {
      this.favoris.update(liste => [...liste, id]);
    }
  }
}