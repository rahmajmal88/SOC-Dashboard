import { Component, OnInit } from '@angular/core';
import { AlertService } from '../../services/alert.service';
import { Alert } from '../../models/alert';

@Component({
  selector: 'app-alert-cards',
  standalone: false,
  templateUrl: './alert-cards.component.html',
  styleUrls: ['./alert-cards.component.css']
})
export class AlertCardsComponent implements OnInit {

  high = 0;
  medium = 0;
  low = 0;

  constructor(private readonly alertService: AlertService) {}

  ngOnInit(): void {
    this.alertService.getAlerts().subscribe((alerts: Alert[]) => {
      this.countAlerts(alerts);
    });
  }

  countAlerts(alerts: Alert[]) {
    this.high = alerts.filter(a => a.severity === 'High').length;
    this.medium = alerts.filter(a => a.severity === 'Medium').length;
    this.low = alerts.filter(a => a.severity === 'Low').length;
  }
}
