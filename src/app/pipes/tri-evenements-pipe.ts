import { Pipe, PipeTransform } from '@angular/core';
import { Evenement } from '../modeles/evenement';

export type Tri = 'date-asc' | 'date-desc' | 'places';

@Pipe({ name: 'triEvenements' })
export class TriEvenementsPipe implements PipeTransform {
  transform(liste: readonly Evenement[], tri: Tri): Evenement[] {
    return [...liste].sort((a, b) => {
      if (tri === 'places') {
        return (b.capacite - b.placesReservees) - (a.capacite - a.placesReservees);
      }
      const difference = a.date.getTime() - b.date.getTime();
      return tri === 'date-asc' ? difference : -difference;
    });
  }
}