import { Component, input } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { RouterLink } from '@angular/router';
import { XpsysBadgeComponent } from 'ui-angular';
import { projectPath } from '../../../app/content/content-index';
import type { Project } from '../../../app/content/content-models';
import { catalog } from '../../../app/content/public-catalog';

@Component({
  selector: 'app-project-list',
  imports: [RouterLink, NgOptimizedImage, XpsysBadgeComponent],
  templateUrl: './project-list.html',
  styleUrl: './project-list.scss',
})
export class ProjectList {
  readonly projects = input.required<readonly Project[]>();
  protected readonly projectPath = projectPath;
  protected readonly media = new Map(catalog.media.map((item) => [item.id, item]));
}
