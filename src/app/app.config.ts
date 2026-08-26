import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideHttpClient } from '@angular/common/http';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    // Active HttpClient dans toute l'application.
    // Sans cette ligne, injecter HttpClient dans un service leve une erreur.
    provideHttpClient(),
  ],
};
