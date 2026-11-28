import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home.component';
import { RegisterComponent } from './pages/register.component';
import { HistoryComponent } from './pages/history.component';
import { DetailComponent } from './pages/detail.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'registro', component: RegisterComponent },
  { path: 'historial', component: HistoryComponent },
  { path: 'detalle/:id', component: DetailComponent },
  { path: '**', redirectTo: '' }
];
