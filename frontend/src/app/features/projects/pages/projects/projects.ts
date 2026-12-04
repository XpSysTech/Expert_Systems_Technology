import { Component } from '@angular/core';
import { catalog } from '../../../../content/public-catalog';
import { ProjectList } from '../../../../../shared/components/project-list/project-list';

@Component({
  selector: 'app-projects',
  imports: [ProjectList],
  templateUrl: './projects.html',
})
export class Projects {
  protected readonly projects = catalog.projects;
}
