import { formatDate } from '@angular/common';
import { Pipe, type PipeTransform } from '@angular/core';

@Pipe({ name: 'publicDate' })
export class PublicDate implements PipeTransform {
  transform(date: string): string {
    return formatDate(date + 'T00:00:00Z', 'd MMM y', 'en', 'UTC');
  }
}
