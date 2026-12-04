import { Component, computed, inject } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';
import { XpsysBadgeComponent, XpsysBreadcrumbComponent, XpsysTabsComponent, type XpsysTabItem } from 'ui-angular';
import { projectContent, safeReference } from '../../../../content/content-index';
import type { Project } from '../../../../content/content-models';
import { catalog } from '../../../../content/public-catalog';
import { DatasetFigure } from '../../../../../shared/components/dataset-figure/dataset-figure';
import { MediaFigure } from '../../../../../shared/components/media-figure/media-figure';
import { MilestoneList } from '../../../../../shared/components/milestone-list/milestone-list';
import { PublicationList } from '../../../../../shared/components/publication-list/publication-list';
import { SystemFlow } from '../../../../../shared/components/system-flow/system-flow';

export function workspaceTabs(project: Project, content: ReturnType<typeof projectContent>): readonly XpsysTabItem[] {
  return [
    { id: 'overview', label: 'Overview' },
    ...(project.architecture ? [{ id: 'architecture', label: 'Architecture' }] : []),
    ...(content.datasets.length ? [{ id: 'statistics', label: 'Statistics' }] : []),
    ...(content.milestones.length ? [{ id: 'roadmap', label: 'Roadmap' }] : []),
    ...(content.publications.length ? [{ id: 'insights', label: 'Insights' }] : []),
    ...(content.media.length ? [{ id: 'gallery', label: 'Gallery' }] : []),
  ];
}

@Component({
  selector: 'app-project-workspace',
  imports: [
    NgOptimizedImage, XpsysBadgeComponent, XpsysBreadcrumbComponent, XpsysTabsComponent,
    DatasetFigure, MediaFigure, MilestoneList, PublicationList, SystemFlow,
  ],
  templateUrl: './project-workspace.html',
  styleUrl: './project-workspace.scss',
})
export class ProjectWorkspace {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly params = toSignal(this.route.queryParamMap, { initialValue: this.route.snapshot.queryParamMap });
  protected readonly project = this.route.snapshot.data['project'] as Project;
  protected readonly content = projectContent(this.project);
  protected readonly tabs = workspaceTabs(this.project, this.content);
  protected readonly selectedTab = computed(() => {
    const value = this.params().get('tab');
    return this.tabs.some((item) => item.id === value) ? value ?? 'overview' : 'overview';
  });
  protected readonly breadcrumbs = [
    { label: 'Home', href: '/' },
    { label: 'Projects', href: '/projects' },
    { label: this.project.name, href: '/projects/' + this.project.slug },
  ];
  protected readonly media = catalog.media.find((item) => item.id === this.project.featuredMediaId);
  protected readonly links = this.project.links?.filter((item) => safeReference(item.url)) ?? [];

  protected selectTab(value: string | undefined): void {
    if (!this.tabs.some((tab) => tab.id === value) || value === this.selectedTab()) return;
    void this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { tab: value === 'overview' ? null : value },
      queryParamsHandling: 'merge',
      scroll: 'manual',
    });
  }
}
