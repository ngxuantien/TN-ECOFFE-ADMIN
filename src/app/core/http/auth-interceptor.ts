import { HttpInterceptorFn, HttpRequest } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { ApiError } from '@core/api/api-response';
import { ANONYMOUS_REQUEST } from '@core/auth/auth-context';
import { AuthStore } from '@core/auth/auth-store';
import { catchError, throwError, from, switchMap } from 'rxjs';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  if (!req.url.startsWith('/api/') || req.context.get(ANONYMOUS_REQUEST)) {
    return next(req);
  }

  const auth = inject(AuthStore);
  const router = inject(Router);
  const sentToken = auth.accessToken();
  return next(withToken(req, sentToken)).pipe(
    catchError((error: unknown) => {
      if (!isUnauthorized(error)) {
        return throwError(() => error);
      }

      const currentToken = auth.accessToken();
      const alreadyRefreshed = currentToken !== null && currentToken !== sentToken;
      const refreshed = alreadyRefreshed ? Promise.resolve() : auth.refresh();

      return from(refreshed).pipe(
        catchError((refreshError: unknown) => {
          if (isUnauthorized(refreshError)) {
            redirectToLogin(router);
          }
          return throwError(() => refreshError);
        }),
        switchMap(() => next(withToken(req, auth.accessToken()))),
      );
    }),
  );
};

function withToken(req: HttpRequest<unknown>, token: string | null): HttpRequest<unknown> {
  return token ? req.clone({ setHeaders: { Authorization: `Bearer ${token}` } }) : req;
}

function isUnauthorized(error: unknown): boolean {
  return error instanceof ApiError && error.status === 401;
}

function redirectToLogin(router: Router): void {
  if (!router.url.startsWith('/login')) {
    void router.navigate(['/login'], { queryParams: { returnUrl: router.url } });
  }
}
