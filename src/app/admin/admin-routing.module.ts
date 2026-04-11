import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { adminGuard } from './admin.guard';
import { MigrationFirestoreComponent } from './migration-firestore/migration-firestore.component';

const routes: Routes = [
  // Admin routes desactivated by default for safety, uncomment to activate
  // { path: '', pathMatch: 'full', redirectTo: 'migration-firestore' },
  // { path: 'migration-firestore', canActivate: [adminGuard], component: MigrationFirestoreComponent },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AdminRoutingModule {}
