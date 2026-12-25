import { Component, OnInit, computed, inject, input, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Evenements } from '../../services/evenements';
import { Reservations } from '../../services/reservations';
import { Session } from '../../services/session';
import { nomComplet } from '../../validateurs/nom-complet';
import { placesDisponibles } from '../../validateurs/places-disponibles';

@Component({
  selector: 'app-reservation',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './reservation.html',
  styleUrl: './reservation.css',
})
export class Reservation implements OnInit {
  private readonly evenements = inject(Evenements);
  private readonly reservations = inject(Reservations);
  private readonly session = inject(Session);

  readonly id = input.required<string>();
  readonly evenement = computed(() => this.evenements.trouver(Number(this.id())));
  readonly confirmation = signal(false);
  readonly possible = computed(() => {
    const e = this.evenement();
    return !!e && e.date > new Date() && e.placesReservees < e.capacite
      && !this.reservations.dejaInscrit(e.id);
  });

  readonly formulaire = new FormGroup({
    nom: new FormControl(this.session.utilisateur()?.nom ?? '', { nonNullable: true, validators: [Validators.required, nomComplet] }),
    telephone: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.pattern(/^\d{8}$/)] }),
    nbPlaces: new FormControl(1, { nonNullable: true, validators: [Validators.required, Validators.min(1), Validators.max(4), Validators.pattern(/^\d+$/)] }),
    reglement: new FormControl(false, { nonNullable: true, validators: [Validators.requiredTrue] }),
  });

  ngOnInit(): void {
    const e = this.evenement();
    if (e) {
      const champ = this.formulaire.controls.nbPlaces;
      champ.addValidators(placesDisponibles(e.capacite - e.placesReservees));
      champ.updateValueAndValidity();
    }
  }

  valider(): void {
    const e = this.evenement();
    if (!e || !this.possible() || this.formulaire.invalid) {
      this.formulaire.markAllAsTouched();
      return;
    }
    const { nbPlaces, telephone } = this.formulaire.getRawValue();
    this.reservations.reserver(e.id, nbPlaces, telephone);
    this.confirmation.set(true);
  }
}