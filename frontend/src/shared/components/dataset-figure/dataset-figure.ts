import { Component, computed, input } from '@angular/core';
import { XpsysChartComponent, XpsysTableComponent } from 'ui-angular';
import type { Dataset } from '../../../app/content/content-models';
import { PublicDate } from '../../pipes/public-date';

@Component({
  selector: 'app-dataset-figure',
  imports: [PublicDate, XpsysChartComponent, XpsysTableComponent],
  templateUrl: './dataset-figure.html',
  styleUrl: './dataset-figure.scss',
})
export class DatasetFigure {
  readonly dataset = input.required<Dataset>();
  protected readonly scale = computed(() => {
    const data = this.dataset();
    if (data.kind !== 'matrix') return { min: 0, span: 1 };
    const values = data.rows.flatMap((row) => row.values);
    const min = Math.min(...values);
    return { min, span: Math.max(...values) - min || 1 };
  });

  protected intensity(value: number): number {
    return Math.round(12 + (value - this.scale().min) / this.scale().span * 48);
  }
}
