import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { XpsysAlertComponent, XpsysBreadcrumbComponent, XpsysCodeBlockComponent, XpsysTableComponent } from 'ui-angular';
import { projectPath, safeReference } from '../../../../content/content-index';
import type { Publication } from '../../../../content/content-models';
import { catalog } from '../../../../content/public-catalog';
import { DatasetFigure } from '../../../../../shared/components/dataset-figure/dataset-figure';
import { MediaFigure } from '../../../../../shared/components/media-figure/media-figure';
import { MilestoneList } from '../../../../../shared/components/milestone-list/milestone-list';
import { PublicationList } from '../../../../../shared/components/publication-list/publication-list';
import { SystemFlow } from '../../../../../shared/components/system-flow/system-flow';
import { PublicDate } from '../../../../../shared/pipes/public-date';

@Component({
  selector: 'app-publication',
  imports: [
    PublicDate, RouterLink, XpsysAlertComponent, XpsysBreadcrumbComponent, XpsysCodeBlockComponent,
    XpsysTableComponent, DatasetFigure, MediaFigure, MilestoneList, PublicationList, SystemFlow,
  ],
  templateUrl: './publication.html',
  styleUrl: './publication.scss',
})
export class PublicationPage {
  protected readonly article = inject(ActivatedRoute).snapshot.data['publication'] as Publication;
  protected readonly projects = catalog.projects.filter((item) => this.article.projectIds.includes(item.id));
  protected readonly related = catalog.publications.filter((item) => this.article.relatedPublicationIds?.includes(item.id));
  protected readonly media = new Map(catalog.media.map((item) => [item.id, item]));
  protected readonly datasets = new Map(catalog.datasets.map((item) => [item.id, item]));
  protected readonly references = this.article.references?.filter((item) => safeReference(item.url)) ?? [];
  protected readonly breadcrumbs = [
    { label: 'Home', href: '/' },
    { label: 'Insights', href: '/insights' },
    { label: this.article.title, href: '/insights/' + this.article.slug },
  ];
  protected readonly projectPath = projectPath;

  protected milestones(ids: readonly string[]) {
    return catalog.milestones.filter((item) => ids.includes(item.id));
  }
}
