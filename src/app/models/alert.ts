export interface Alert {
  id: number;
  title: string;
  severity: 'High' | 'Medium' | 'Low';
  sourceIp: string;
  destination: string;
  time: Date;
  mitre: string[];
  status: 'New' | 'Investigating' | 'Closed';
}
