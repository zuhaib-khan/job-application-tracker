import { Component } from '@angular/core';
import { JobCardComponent } from '../job-card-component/job-card-component';
import { JobStatsComponent } from '../job-stats-component/job-stats-component';

@Component({
  selector: 'app-job-list-component',
  imports: [JobCardComponent, JobStatsComponent],
  templateUrl: './job-list-component.html',
  styleUrl: './job-list-component.scss',
})
export class JobListComponent {

  jobs = [
    {
      id: 1,
      company: 'FiberSmith',
      role: 'Software Developer',
      status: 'Interviewing',
      appliedDate: '2026-06-01'
    },
    {
      id: 2,
      company: 'Mayo Clinic',
      role: 'Platform Engineer',
      status: 'Applied',
      appliedDate: '2026-06-02'
    },
    {
      id: 3,
      company: 'Amazon',
      role: 'SDE I',
      status: 'Rejected',
      appliedDate: '2026-05-20'
    },
    {
      id: 4,
      company: 'NYSIF',
      role: 'Programmer Analyst',
      status: 'Applied',
      appliedDate: '2026-05-15'
    }
  ];
}
