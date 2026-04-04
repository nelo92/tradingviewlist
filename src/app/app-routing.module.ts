import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [   
  { path: '', pathMatch: 'full', redirectTo: 'list' },
  {
    path: 'list',
    loadChildren: () => import('./list/list.module').then((m) => m.ListModule),
  },
  {
    path: 'v2',
    loadChildren: () => import('./v2/v2.module').then((m) => m.V2Module),
  },
  { path: 'TEST', redirectTo: 'test' },
  { path: 'test', loadComponent: () => import('./test/test.component').then(m => m.TestComponent) },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
