import { provideHttpClient, withFetch, withInterceptors } from '@angular/common/http';
import {
  ApplicationConfig,
  inject,
  provideAppInitializer,
  provideBrowserGlobalErrorListeners,
} from '@angular/core';
import { provideRouter, withComponentInputBinding } from '@angular/router';

import { AuthStore } from '@core/auth/auth-store';
import { apiUrlInterceptor } from '@core/http/api-url-interceptor';
import { errorInterceptor } from '@core/http/error-interceptor';
import { routes } from './app.routes';
import { authInterceptor } from '@core/http/auth-interceptor';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes, withComponentInputBinding()),
    provideHttpClient(
      withFetch(),
      withInterceptors([authInterceptor, apiUrlInterceptor, errorInterceptor]),
    ),
    provideAppInitializer(() => inject(AuthStore).restore()),
  ],
};
