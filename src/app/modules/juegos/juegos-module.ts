import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { JuegosRoutingModule } from './juegos-routing-module';
import { ListJuegosComponent } from './pages/list-juegos/list-juegos.component';
import { TableJuegosComponent } from './components/table-juegos/table-juegos.component';
import { SharedModule } from '../shared/shared-module';

@NgModule({
  declarations: [
    ListJuegosComponent,
    TableJuegosComponent
  ],
  imports: [
    CommonModule,
    JuegosRoutingModule,
    SharedModule,
  ]
})
export class JuegosModule { }