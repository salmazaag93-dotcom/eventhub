import { Evenement } from '../modeles/evenement';

export const EVENEMENTS: Evenement[] = [
  { id: 1, titre: 'Initiation Arduino', description: 'Découvrir la carte Arduino avec des exercices pratiques.', categorie: 'atelier', club: 'Club Robotique', date: new Date('2027-01-15T14:00'), lieu: 'Labo 3', capacite: 20, placesReservees: 5, gratuit: true },
  { id: 2, titre: 'Créer sa startup', description: 'Conférence sur les étapes pour lancer une entreprise.', categorie: 'conference', club: 'Club Entrepreneuriat', date: new Date('2027-01-20T10:00'), lieu: 'Amphi A', capacite: 100, placesReservees: 100, gratuit: true },
  { id: 3, titre: 'Tournoi de football', description: 'Compétition amicale entre les classes du campus.', categorie: 'competition', club: 'Club Sport', date: new Date('2027-02-05T09:00'), lieu: 'Stade', capacite: 40, placesReservees: 39, gratuit: false },
  { id: 4, titre: 'Sortie à Sidi Bou Saïd', description: 'Une journée de découverte et de détente entre étudiants.', categorie: 'sortie', club: 'Club Culture', date: new Date('2027-02-14T08:30'), lieu: 'Sidi Bou Saïd', capacite: 30, placesReservees: 27, gratuit: false },
  { id: 5, titre: 'Hackathon 24h', description: 'Développer une application en équipe en 24 heures.', categorie: 'competition', club: 'Club Informatique', date: new Date('2027-03-06T09:00'), lieu: 'Salle B12', capacite: 50, placesReservees: 12, gratuit: true },
  { id: 6, titre: 'Atelier Git et GitHub', description: 'Apprendre à versionner et partager son code source.', categorie: 'atelier', club: 'Club Informatique', date: new Date('2026-11-10T14:00'), lieu: 'Labo 1', capacite: 25, placesReservees: 18, gratuit: true },
  { id: 7, titre: 'Intelligence artificielle', description: 'Conférence sur les usages actuels de l’IA.', categorie: 'conference', club: 'Club Informatique', date: new Date('2027-03-18T11:00'), lieu: 'Amphi B', capacite: 80, placesReservees: 30, gratuit: true },
  { id: 8, titre: 'Randonnée à Zaghouan', description: 'Marche en pleine nature encadrée par le club.', categorie: 'sortie', club: 'Club Sport', date: new Date('2027-04-03T07:00'), lieu: 'Zaghouan', capacite: 35, placesReservees: 10, gratuit: false },
];
