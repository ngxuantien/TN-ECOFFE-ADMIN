import { provideHttpClient, withFetch, withInterceptors } from '@angular/common/http';
import {
  ApplicationConfig,
  inject,
  provideAppInitializer,
  provideBrowserGlobalErrorListeners,
} from '@angular/core';
import { provideRouter } from '@angular/router';

import { AuthStore } from '@core/auth/auth-store';
import { apiUrlInterceptor } from '@core/http/api-url-interceptor';
import { errorInterceptor } from '@core/http/error-interceptor';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideHttpClient(withFetch(), withInterceptors([apiUrlInterceptor, errorInterceptor])),
    provideAppInitializer(() => inject(AuthStore).restore()),
  ],
};
