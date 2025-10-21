import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideStore } from '@ngrx/store';
import { iceCreamReducer } from './store/ice-cream.reducer';

import { routes } from './app.routes';
import { provideStoreDevtools } from '@ngrx/store-devtools';
import { provideEffects } from '@ngrx/effects';
import { IceCreamEffects } from './store/ice-cream.effects';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes), 
    provideStore({ iceCream: iceCreamReducer }),
    provideEffects([IceCreamEffects]),
    provideStoreDevtools({
      maxAge: 25, // Retains last 25 states
      trace: true,
      traceLimit: 75 // Limit trace history to 75
    })
  ]
};
