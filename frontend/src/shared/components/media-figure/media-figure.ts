import { Component, input } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import type { Media } from '../../../app/content/content-models';
import { PublicDate } from '../../pipes/public-date';

@Component({
  selector: 'app-media-figure',
  imports: [PublicDate, NgOptimizedImage],
  templateUrl: './media-figure.html',
  styleUrl: './media-figure.scss',
})
export class MediaFigure {
  readonly media = input.required<Media>();
}
