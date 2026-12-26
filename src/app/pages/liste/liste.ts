import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CarteEvenement } from '../../composants/carte-evenement/carte-evenement';
import { Categorie } from '../../modeles/evenement';
import { FiltreEvenementsPipe } from '../../pipes/filtre-evenements';
import { Tri, TriEvenementsPipe } from '../../pipes/tri-evenements';
import { Evenements } from '../../services/evenements';
import { Router } from '@angular/router';
import { Session } from '../../services/session';
@Component({
  selector: 'app-liste',
  imports: [FormsModule, CarteEvenement, FiltreEvenementsPipe, TriEvenementsPipe],
  templateUrl: './liste.html',
  styleUrl: './liste.css',
})
export class Liste {
  private readonly service = inject(Evenements);
  readonly session = inject(Session);
  private readonly router = inject(Router);
  readonly evenements = this.service.liste;
  readonly favoris = signal<number[]>([]);

  readonly recherche = signal('');
  readonly categorie = signal<Categorie | 'toutes'>('toutes');
  readonly tri = signal<Tri>('date-asc');

   ajouterFavori(id: number): void {
    if (!this.session.connecte()) {
      this.router.navigate(['/connexion'], { queryParams: { retour: '/evenements' } });
      return;
    }
    if (!this.favoris().includes(id)) {
      this.favoris.update(liste => [...liste, id]);
    }
  }
}