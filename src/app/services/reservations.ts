import { Injectable, computed, inject, signal } from '@angular/core';
import { Reservation } from '../modeles/reservation';
import { Evenements } from './evenements';
import { Session } from './session';

@Injectable({ providedIn: 'root' })
export class Reservations {
  private readonly evenements = inject(Evenements);
  private readonly session = inject(Session);

  private readonly _liste = signal<Reservation[]>([]);

  readonly mesReservations = computed(() =>
    this._liste().filter(r => r.email === this.session.utilisateur()?.email)
  );

  dejaInscrit(evenementId: number): boolean {
    return this.mesReservations().some(r => r.evenementId === evenementId);
  }

  reserver(evenementId: number, nbPlaces: number, telephone: string): void {
    const utilisateur = this.session.utilisateur();
    if (!utilisateur) {
      return;
    }
    const reservation: Reservation = {
      id: Date.now(),
      evenementId,
      email: utilisateur.email,
      nbPlaces,
      telephone,
      dateReservation: new Date(),
    };
    this._liste.update(liste => [...liste, reservation]);
    this.evenements.modifierPlaces(evenementId, nbPlaces);
  }

  annuler(id: number): void {
    const reservation = this.mesReservations().find(r => r.id === id);
    if (!reservation) {
      return;
    }
    this._liste.update(liste => liste.filter(r => r.id !== id));
    this.evenements.modifierPlaces(reservation.evenementId, -reservation.nbPlaces);
  }
}