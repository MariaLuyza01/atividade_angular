//app.config.ts e o painel de controle onde ativa as rotas e o acesso a internet 

import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes'; // Diz ao Angular como navegar entre as telas
import { provideHttpClient } from '@angular/common/http';// Permite que o sistema busque os dados dos usuários na internet (API)

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideHttpClient()
  ]
};
