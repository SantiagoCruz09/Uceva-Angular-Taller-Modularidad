import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: 'users',
    loadChildren: () => import('./modules/users/users-module').then(m => m.UsersModule)
  },
  {
    path: 'products',
    loadChildren: () => import('./modules/products/products-module').then(m => m.ProductsModule)
  },
  {
    path: 'cursos',
    loadChildren: () => import('./modules/cursos/cursos-module').then(m => m.CursosModule)
  },
  {
  path: 'proveedores',
  loadChildren: () => import('./modules/proveedores/proveedores-module').then(m => m.ProveedoresModule)
},
{
  path: 'juegos',
  loadChildren: () => import('./modules/juegos/juegos-module').then(m => m.JuegosModule)
},
  {
    path: '**',
    redirectTo: 'users'
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }