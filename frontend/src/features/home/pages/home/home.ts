import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { catalog, engineeringCycle, sitePurpose } from '../../../../app/content/public-catalog';
import { newestPublications, projectPath, publicationPath } from '../../../../app/content/content-index';
import { DatasetFigure } from '../../../../shared/components/dataset-figure/dataset-figure';
import { ProjectList } from '../../../../shared/components/project-list/project-list';
import { PublicationList } from '../../../../shared/components/publication-list/publication-list';
import { SystemFlow } from '../../../../shared/components/system-flow/system-flow';
import { PublicDate } from '../../../../shared/pipes/public-date';

@Component({
  selector: 'app-home',
  imports: [PublicDate, RouterLink, DatasetFigure, ProjectList, PublicationList, SystemFlow],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  protected readonly cycle = engineeringCycle;
  protected readonly purpose = sitePurpose;
  protected readonly projects = catalog.projects.filter((project) => project.featured);
  protected readonly publications = newestPublications(catalog.publications.filter((item) => item.featured)).slice(0, 3);
  protected readonly measurements = catalog.datasets.flatMap((dataset) => {
    const project = catalog.projects.find((item) => item.id === dataset.projectId);
    return dataset.featured && project ? [{ dataset, project }] : [];
  });
  protected readonly updates = [
    ...catalog.publications.map((item) => ({ title: item.title, date: item.publishedAt, url: publicationPath(item) })),
    ...catalog.milestones.flatMap((item) => {
      const project = catalog.projects.find((candidate) => candidate.id === item.projectId);
      return item.completedAt && project ? [{ title: item.title, date: item.completedAt, url: projectPath(project), tab: 'roadmap' }] : [];
    }),
  ].sort((first, second) => second.date.localeCompare(first.date)).slice(0, 4);
  protected readonly projectPath = projectPath;
}
