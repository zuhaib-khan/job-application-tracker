import { Component, input, Input } from '@angular/core';
import { JobListComponent } from '../job-list-component/job-list-component';

@Component({
  selector: 'app-job-card-component',
  imports: [],
  templateUrl: './job-card-component.html',
  styleUrl: './job-card-component.scss',
})
export class JobCardComponent {
  @Input() job : any ;
}
