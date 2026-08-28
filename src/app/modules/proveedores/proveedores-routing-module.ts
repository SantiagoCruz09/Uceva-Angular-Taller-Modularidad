import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ListProveedoresComponent } from './pages/list-proveedores/list-proveedores.component';

const routes: Routes = [
  { path: 'list-proveedores', component: ListProveedoresComponent },
  { path: '**', redirectTo: 'list-proveedores' }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ProveedoresRoutingModule { }