import { CanActivateFn } from '@angular/router';

export const onboaringGuard: CanActivateFn = (route, state) => {
  return true;
};
