import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { XpsysBadgeComponent } from 'ui-angular';
import type { Milestone } from '../../../app/content/content-models';
import { publicationPath } from '../../../app/content/content-index';
import { catalog } from '../../../app/content/public-catalog';
import { PublicDate } from '../../pipes/public-date';

@Component({
  selector: 'app-milestone-list',
  imports: [PublicDate, RouterLink, XpsysBadgeComponent],
  templateUrl: './milestone-list.html',
  styleUrl: './milestone-list.scss',
})
export class MilestoneList {
  readonly milestones = input.required<readonly Milestone[]>();
  protected readonly entries = computed(() => this.milestones().map((milestone) => ({
    ...milestone,
    dependencies: catalog.milestones.filter((item) => milestone.dependsOn?.includes(item.id)),
    publications: catalog.publications.filter((item) => milestone.publicationIds?.includes(item.id)),
  })));
  protected readonly publicationPath = publicationPath;
}
