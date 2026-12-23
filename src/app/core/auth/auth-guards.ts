import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthStore } from './auth-store';

export const authGuard: CanActivateFn = (_route, state) =>
  inject(AuthStore).isAuthenticated() ||
  inject(Router).createUrlTree(['/login'], { queryParams: { returnUrl: state.url } });

export const passwordChangedGuard: CanActivateFn = () =>
  !inject(AuthStore).user()?.mustChangePassword ||
  inject(Router).createUrlTree(['/change-password']);

export const ownerGuard: CanActivateFn = () =>
  inject(AuthStore).isOwner() || inject(Router).createUrlTree(['/']);

export const guestGuard: CanActivateFn = async () => {
  const auth = inject(AuthStore);
  const router = inject(Router);

  if (auth.isAuthenticated()) return router.createUrlTree(['/']);
  return (await auth.isSetupRequired()) ? router.createUrlTree(['/setup']) : true;
};

export const setupGuard: CanActivateFn = async () => {
  const auth = inject(AuthStore);
  const router = inject(Router);

  if (auth.isAuthenticated()) return router.createUrlTree(['/']);
  return (await auth.isSetupRequired()) || router.createUrlTree(['/login']);
};
