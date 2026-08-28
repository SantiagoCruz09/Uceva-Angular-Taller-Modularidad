import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProveedoresRoutingModule } from './proveedores-routing-module';
import { ListProveedoresComponent } from './pages/list-proveedores/list-proveedores.component';
import { TableProveedoresComponent } from './components/table-proveedores/table-proveedores.component';
import { SharedModule } from '../shared/shared-module';

@NgModule({
  declarations: [
    ListProveedoresComponent,
    TableProveedoresComponent
  ],
  imports: [
    CommonModule,
    ProveedoresRoutingModule,
    SharedModule,
  ]
})
export class ProveedoresModule { }