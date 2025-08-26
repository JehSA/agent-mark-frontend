import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterModule],
  template: `
    <nav class="navbar navbar-expand-lg navbar-dark bg-primary">
      <div class="container">
        <a class="navbar-brand" routerLink="/">Agente de Marketing com IA</a>
        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav"
                aria-controls="navbarNav" aria-expanded="false" aria-label="Alternar navegação">
          <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse" id="navbarNav">
          <ul class="navbar-nav">
            <li class="nav-item">
              <a class="nav-link" routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{exact: true}">Painel</a>
            </li>
            <li class="nav-item">
              <a class="nav-link" routerLink="/youtube-short" routerLinkActive="active">YouTube Shorts</a>
            </li>
            <li class="nav-item">
              <a class="nav-link" routerLink="/social-post" routerLinkActive="active">Postagens - Redes Sociais</a>
            </li>
            <li class="nav-item">
              <a class="nav-link" routerLink="/scheduler" routerLinkActive="active">Agendador</a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  `,
  styles: [`
    .navbar-brand {
      font-weight: bold;
    }
    .active {
      font-weight: bold;
      text-decoration: underline;
    }
  `]
})
export class NavbarComponent {}
