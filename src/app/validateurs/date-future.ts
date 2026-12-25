import { ValidatorFn } from '@angular/forms';

export const dateFuture: ValidatorFn = control => {
  if (!control.value) {
    return null;
  }
  return new Date(control.value) > new Date() ? null : { dateFuture: true };
};