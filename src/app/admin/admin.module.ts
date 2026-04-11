import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { AdminRoutingModule } from './admin-routing.module';
import { MigrationFirestoreComponent } from './migration-firestore/migration-firestore.component';

@NgModule({
  declarations: [MigrationFirestoreComponent],
  imports: [
    CommonModule,
    MatButtonModule,
    AdminRoutingModule,
  ],
})
export class AdminModule {}
