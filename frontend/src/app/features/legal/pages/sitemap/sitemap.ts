import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { publicNavigation } from '../../../../app.routes';
import { catalog } from '../../../../content/public-catalog';
import { projectPath, publicationPath } from '../../../../content/content-index';

@Component({ imports: [RouterLink], selector: 'app-sitemap', styleUrl: './sitemap.scss', templateUrl: './sitemap.html' })
export class Sitemap {
  protected readonly groups = [
    { title: 'Website', links: publicNavigation.map(({ label, url }) => ({ label, path: url })) },
    { title: 'Projects', links: catalog.projects.map((project) => ({ label: project.name, path: projectPath(project) })) },
    ...(catalog.publications.length ? [{
      title: 'Publications',
      links: catalog.publications.map((publication) => ({ label: publication.title, path: publicationPath(publication) })),
    }] : []),
    { title: 'Legal', links: [
      { label: 'Privacy notice', path: '/legal/privacy' },
      { label: 'Website terms', path: '/legal/terms' },
      { label: 'Accessibility', path: '/legal/accessibility' },
    ] },
  ];
}
