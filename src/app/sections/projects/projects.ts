import { Component } from '@angular/core';
import { CV_DATA } from '../../core/data/cv.data';

@Component({
  selector: 'app-projects',
  templateUrl: './projects.html',
  styleUrl: './projects.scss',
})
export class ProjectsComponent {
  readonly projects = CV_DATA.projects;
}
