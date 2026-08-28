import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { CursosRoutingModule } from './cursos-routing-module';
import { ListCursosComponent } from './pages/list-cursos/list-cursos.component';
import { TableCursosComponent } from './components/table-cursos/table-cursos.component';
import { SharedModule } from '../shared/shared-module';

@NgModule({
  declarations: [
    ListCursosComponent,
    TableCursosComponent
  ],
  imports: [
    CommonModule,
    CursosRoutingModule,
    SharedModule,
  ]
})
export class CursosModule { }