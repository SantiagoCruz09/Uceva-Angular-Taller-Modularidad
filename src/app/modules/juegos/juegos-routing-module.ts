import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ListJuegosComponent } from './pages/list-juegos/list-juegos.component';

const routes: Routes = [
  { path: 'list-juegos', component: ListJuegosComponent },
  { path: '**', redirectTo: 'list-juegos' }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class JuegosRoutingModule { }