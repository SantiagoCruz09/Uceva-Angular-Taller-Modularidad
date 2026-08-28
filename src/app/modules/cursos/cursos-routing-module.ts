import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ListCursosComponent } from './pages/list-cursos/list-cursos.component';

const routes: Routes = [
  {
    path: 'list-cursos',
    component: ListCursosComponent
  },
  {
    path: '**',
    redirectTo: 'list-cursos'
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CursosRoutingModule { }