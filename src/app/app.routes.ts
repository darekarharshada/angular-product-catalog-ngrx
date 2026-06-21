import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { PolicyTableComponent } from '../app/policy-table/policy-table.component'

export const routes: Routes = [
  { path: '', redirectTo: 'policy', pathMatch: 'full' },

  {
    path: 'policy',
    component: PolicyTableComponent 
  },

  // {
  //   path: 'login',
  //   loadComponent: () =>
  //     import('./features/auth/login/login.component').then(m => m.LoginComponent),
  // },
  // {
  //   path: 'products',
  //   canActivate: [authGuard],
  //   children: [
  //     {
  //       path: '',
  //       loadComponent: () =>
  //         import('./features/products/product-list/product-list.component').then(m => m.ProductListComponent),
  //     },
  //     {
  //       path: 'add',
  //       loadComponent: () =>
  //         import('./features/products/product-form/product-form.component').then(m => m.ProductFormComponent),
  //     },
  //     {
  //       path: ':id',
  //       loadComponent: () =>
  //         import('./features/products/product-detail/product-detail.component').then(m => m.ProductDetailComponent),
  //     },
  //     {
  //       path: ':id/edit',
  //       loadComponent: () =>
  //         import('./features/products/product-form/product-form.component').then(m => m.ProductFormComponent),
  //     },
  //   ],
  // },
  // { path: '**', redirectTo: 'products' },
];
