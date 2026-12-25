import { Injectable, signal } from '@angular/core';
import { EVENEMENTS } from '../donnees/evenements';
import { Evenement } from '../modeles/evenement';

@Injectable({ providedIn: 'root' })
export class Evenements {
  private readonly _liste = signal<Evenement[]>(EVENEMENTS);
  readonly liste = this._liste.asReadonly();

  trouver(id: number): Evenement | undefined {
    return this._liste().find(e => e.id === id);
  }

  ajouter(donnees: Omit<Evenement, 'id' | 'placesReservees'>): number {
    const id = Math.max(0, ...this._liste().map(e => e.id)) + 1;
    this._liste.update(liste => [...liste, { ...donnees, id, placesReservees: 0 }]);
    return id;
  }

  modifierPlaces(id: number, difference: number): void {
    this._liste.update(liste =>
      liste.map(e =>
        e.id === id ? { ...e, placesReservees: e.placesReservees + difference } : e
      )
    );
  }
}