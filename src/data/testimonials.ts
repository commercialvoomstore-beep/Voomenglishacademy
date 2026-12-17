import type { Txt } from '../i18n/ui';

export type Testimonial = {
  name: string; // Prénom et initiale, avec l'accord de la personne.
  role: Txt; // Exemple : { fr: 'Étudiante, Anglais général B1', en: 'Student, General English B1' }
  text: Txt;
};

// Avis d'apprenants. Ajoutez ici de vrais témoignages uniquement.
// La section « Témoignages » de l'accueil reste masquée tant que cette liste est vide.
export const testimonials: Testimonial[] = [];
