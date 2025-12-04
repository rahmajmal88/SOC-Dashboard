import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { DashboardRoutingModule } from './dashboard-routing-module';
import { AlertCardsComponent } from './alert-cards/alert-cards.component';
import { AlertTableComponent } from './alert-table/alert-table.component';
import { FiltersComponent } from './filters/filters.component';


@NgModule({
  declarations: [
    AlertCardsComponent,
    AlertTableComponent,
    FiltersComponent
  ],
  imports: [
    CommonModule,
    DashboardRoutingModule
  ]
})
export class DashboardModule { }
