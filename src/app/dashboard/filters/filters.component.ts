import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-filters',
  standalone: false,
  templateUrl: './filters.component.html',
  styleUrls: ['./filters.component.css']
})
export class FiltersComponent {
  @Output() filter = new EventEmitter<'High' | 'Medium' | 'Low' | 'All'>();

  applyFilter(severity: 'High' | 'Medium' | 'Low' | 'All') {
    this.filter.emit(severity);
  }
}

