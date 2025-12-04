export interface Incident {
  id: number;
  alertId: number;
  description: string;
  timeline: string[];
  analystNotes: string;
  status: 'Open' | 'Resolved';
}
