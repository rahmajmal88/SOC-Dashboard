import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { IncidentService } from '../../services/incident.service';
import { Incident } from '../../models/incident';

@Component({
  selector: 'app-incident-details',
  standalone: false,
  templateUrl: './incident-details.component.html',
  styleUrls: ['./incident-details.component.css']
})
export class IncidentDetailsComponent implements OnInit {

  incident?: Incident;

  constructor(private readonly route: ActivatedRoute, private readonly incidentService: IncidentService) {}

  ngOnInit(): void {
    const alertId = Number(this.route.snapshot.paramMap.get('id'));
    this.incident = this.incidentService.getIncident(alertId);
  }
}

