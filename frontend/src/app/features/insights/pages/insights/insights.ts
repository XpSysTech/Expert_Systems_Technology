import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { XpsysButtonComponent, XpsysEmptyComponent, XpsysInputComponent, XpsysNativeSelectComponent } from 'ui-angular';
import { filterPublications, newestPublications } from '../../../../content/content-index';
import { catalog } from '../../../../content/public-catalog';
import { PublicationList } from '../../../../../shared/components/publication-list/publication-list';

@Component({
  selector: 'app-insights',
  imports: [
    XpsysButtonComponent, XpsysEmptyComponent, XpsysInputComponent, XpsysNativeSelectComponent,
    PublicationList, RouterLink,
  ],
  templateUrl: './insights.html',
  styleUrl: './insights.scss',
})
export class Insights {
  protected readonly publications = catalog.publications;
  protected readonly featured = newestPublications(this.publications.filter((item) => item.featured));
  protected readonly search = signal('');
  protected readonly type = signal('');
  protected readonly projectId = signal('');
  protected readonly topic = signal('');
  protected readonly types = Array.from(new Set(this.publications.map((item) => item.type))).sort()
    .map((value) => ({ value, label: value }));
  protected readonly topics = Array.from(new Set(this.publications.flatMap((item) => item.tags))).sort()
    .map((value) => ({ value, label: value }));
  protected readonly projects = catalog.projects.filter((item) => this.publications.some((publication) => publication.projectIds.includes(item.id)))
    .map((item) => ({ value: item.id, label: item.name }));
  protected readonly isFiltered = computed(() => Boolean(this.search().trim() || this.type() || this.projectId() || this.topic()));
  protected readonly matching = computed(() => filterPublications(this.publications, {
    search: this.search(), type: this.type(), projectId: this.projectId(), topic: this.topic(),
  }));

  protected reset(): void {
    this.search.set('');
    this.type.set('');
    this.projectId.set('');
    this.topic.set('');
  }
}
