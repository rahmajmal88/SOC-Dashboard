import { Component, OnInit } from '@angular/core';
import { AlertService } from '../../services/alert.service';
import { Alert } from '../../models/alert';
import { Router } from '@angular/router';

@Component({
  selector: 'app-alert-table',
  standalone: false,
  templateUrl: './alert-table.component.html',
  styleUrls: ['./alert-table.component.css']
})
export class AlertTableComponent implements OnInit {

  alerts: Alert[] = [];

  constructor(private readonly alertService: AlertService, private readonly router: Router) {}

  ngOnInit(): void {
    this.alertService.getAlerts().subscribe((data: Alert[]) => this.alerts = data);
  }

  viewIncident(alertId: number) {
    this.router.navigate(['/incident', alertId]);
  }

  onFilter(severity: 'High' | 'Medium' | 'Low' | 'All') {
    this.alerts = this.alertService.filterAlerts(severity);
  }
}
