import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CarteEvenement } from '../../composants/carte-evenement/carte-evenement';
import { Categorie } from '../../modeles/evenement';
import { FiltreEvenementsPipe } from '../../pipes/filtre-evenements';
import { Tri, TriEvenementsPipe } from '../../pipes/tri-evenements';
import { Evenements } from '../../services/evenements';

@Component({
  selector: 'app-liste',
  imports: [FormsModule, CarteEvenement, FiltreEvenementsPipe, TriEvenementsPipe],
  templateUrl: './liste.html',
  styleUrl: './liste.css',
})
export class Liste {
  private readonly service = inject(Evenements);
  readonly evenements = this.service.liste;
  readonly favoris = signal<number[]>([]);

  readonly recherche = signal('');
  readonly categorie = signal<Categorie | 'toutes'>('toutes');
  readonly tri = signal<Tri>('date-asc');

  ajouterFavori(id: number): void {
    if (!this.favoris().includes(id)) {
      this.favoris.update(liste => [...liste, id]);
    }
  }
}