import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { IncidentsRoutingModule } from './incidents-routing-module';
import { IncidentDetailsComponent } from './incident-details/incident-details.component';


@NgModule({
  declarations: [
    IncidentDetailsComponent
  ],
  imports: [
    CommonModule,
    RouterModule,
    IncidentsRoutingModule
  ]
})
export class IncidentsModule { }
