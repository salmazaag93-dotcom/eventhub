import { ValidatorFn } from '@angular/forms';

export const nomComplet: ValidatorFn = control => {
  const mots = String(control.value ?? '').trim().split(/\s+/);
  return mots.length >= 2 ? null : { nomComplet: true };
};