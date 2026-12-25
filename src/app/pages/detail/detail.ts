import { DatePipe } from '@angular/common';
import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BadgeCategorie } from '../../composants/badge-categorie/badge-categorie';
import { EtatPlacesPipe } from '../../pipes/etat-places';
import { Evenements } from '../../services/evenements';
import { Reservations } from '../../services/reservations';

@Component({
  selector: 'app-detail',
  imports: [DatePipe, RouterLink, BadgeCategorie, EtatPlacesPipe],
  templateUrl: './detail.html',
  styleUrl: './detail.css',
})
export class Detail {
  private readonly evenements = inject(Evenements);
  private readonly reservations = inject(Reservations);

  readonly id = input.required<string>();

  readonly evenement = computed(() => this.evenements.trouver(Number(this.id())));
  readonly dejaInscrit = computed(() => this.reservations.dejaInscrit(Number(this.id())));

  estTermine(date: Date): boolean {
    return date < new Date();
  }
}