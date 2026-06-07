import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './components/header-component/header-component';
import { JobStatsComponent } from './components/job-stats-component/job-stats-component';
import { JobListComponent } from './components/job-list-component/job-list-component';
import { JobCardComponent } from './components/job-card-component/job-card-component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, HeaderComponent, JobStatsComponent, JobListComponent, JobCardComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('Job-Application-Tracker');
}
