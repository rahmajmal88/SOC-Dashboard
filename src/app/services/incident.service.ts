import { Injectable } from '@angular/core';
import { Incident } from '../models/incident';

@Injectable({
  providedIn: 'root'
})
export class IncidentService {

  private readonly incidents: Incident[] = [
    { id: 1, alertId: 1, description: 'Brute force detected on web server.', timeline: ['12:01 login attempt', '12:05 multiple failed attempts'], analystNotes: 'Check firewall logs.', status: 'Open' },
    { id: 2, alertId: 2, description: 'Suspicious admin login from unknown IP.', timeline: ['09:00 login', '09:15 password reset'], analystNotes: 'Verify user identity.', status: 'Open' },
  ];

  getIncident(alertId: number) {
    return this.incidents.find(i => i.alertId === alertId);
  }
}
