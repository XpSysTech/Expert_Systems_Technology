import { Component, input } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { RouterLink } from '@angular/router';
import { projectPath, publicationPath } from '../../../app/content/content-index';
import type { Publication } from '../../../app/content/content-models';
import { catalog } from '../../../app/content/public-catalog';
import { PublicDate } from '../../pipes/public-date';

@Component({
  selector: 'app-publication-list',
  imports: [PublicDate, NgOptimizedImage, RouterLink],
  templateUrl: './publication-list.html',
  styleUrl: './publication-list.scss',
})
export class PublicationList {
  readonly publications = input.required<readonly Publication[]>();
  protected readonly publicationPath = publicationPath;
  protected readonly projectPath = projectPath;
  protected readonly projects = new Map(catalog.projects.map((item) => [item.id, item]));
  protected readonly media = new Map(catalog.media.map((item) => [item.id, item]));
}
