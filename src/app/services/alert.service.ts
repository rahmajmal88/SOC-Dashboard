import { Injectable } from '@angular/core';
import { BehaviorSubject, interval } from 'rxjs';
import { Alert } from '../models/alert';

@Injectable({
  providedIn: 'root'
})
export class AlertService {

  private readonly alertsSubject = new BehaviorSubject<Alert[]>([
    { id: 1, title: 'Brute Force Attack', severity: 'High', sourceIp: '45.77.22.1', destination: 'Web Server', time: new Date(), mitre: ['T1110'], status: 'New' },
    { id: 2, title: 'Suspicious Login', severity: 'Medium', sourceIp: '102.44.5.9', destination: 'Admin Panel', time: new Date(), mitre: ['T1078'], status: 'Investigating' },
    { id: 3, title: 'Phishing Attempt', severity: 'Low', sourceIp: '192.168.1.100', destination: 'User Email', time: new Date(), mitre: ['T1566'], status: 'New' },
  ]);

  alerts$ = this.alertsSubject.asObservable();

  constructor() {
    // Simulate live alerts every 10 seconds
    interval(10000).subscribe(() => this.addRandomAlert());
  }

  getAlerts() {
    return this.alerts$;
  }

  filterAlerts(severity: 'High' | 'Medium' | 'Low' | 'All'): Alert[] {
    if (severity === 'All') return this.alertsSubject.getValue();
    return this.alertsSubject.getValue().filter((a: Alert) => a.severity === severity);
  }

  private addRandomAlert() {
    const severities: ('High'|'Medium'|'Low')[] = ['High','Medium','Low'];
    const randomSeverity = severities[Math.floor(Math.random() * severities.length)];
    const newAlert: Alert = {
      id: Date.now(),
      title: `Random ${randomSeverity} Alert`,
      severity: randomSeverity,
      sourceIp: `192.168.${Math.floor(Math.random()*255)}.${Math.floor(Math.random()*255)}`,
      destination: 'Server',
      time: new Date(),
      mitre: ['T1001'],
      status: 'New'
    };
    const updated = [...this.alertsSubject.getValue(), newAlert];
    this.alertsSubject.next(updated);
  }
}
