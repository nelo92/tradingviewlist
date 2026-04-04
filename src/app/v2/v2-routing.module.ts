import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { V2WelcomeComponent } from './v2-welcome/v2-welcome.component';

const routes: Routes = [
  { path: '', component: V2WelcomeComponent },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class V2RoutingModule {}
