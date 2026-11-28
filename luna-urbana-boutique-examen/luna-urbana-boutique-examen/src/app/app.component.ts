import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <nav class="navbar navbar-expand-lg navbar-dark" style="background:#15121a">
      <div class="container py-2">
        <a class="navbar-brand" routerLink="/">🌙 Luna Urbana Boutique</a>
        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#menu">
          <span class="navbar-toggler-icon"></span>
        </button>
        <div id="menu" class="collapse navbar-collapse">
          <ul class="navbar-nav ms-auto">
            <li class="nav-item"><a class="nav-link" routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{exact:true}">Inicio</a></li>
            <li class="nav-item"><a class="nav-link" routerLink="/registro" routerLinkActive="active">Registrar pedido</a></li>
            <li class="nav-item"><a class="nav-link" routerLink="/historial" routerLinkActive="active">Historial</a></li>
          </ul>
        </div>
      </div>
    </nav>

    <main><router-outlet></router-outlet></main>

    <footer class="footer py-4">
      <div class="container text-center small">Luna Urbana Boutique · Aplicación académica Angular · IndexedDB + Bootstrap</div>
    </footer>
  `
})
export class AppComponent {}
