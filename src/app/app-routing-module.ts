import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AlertTableComponent } from './dashboard/alert-table/alert-table.component';
import { IncidentDetailsComponent } from './incidents/incident-details/incident-details.component';

const routes: Routes = [
  { path: '', redirectTo: '/dashboard', pathMatch: 'full' },
  { path: 'dashboard', component: AlertTableComponent },
  { path: 'incident/:id', component: IncidentDetailsComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
