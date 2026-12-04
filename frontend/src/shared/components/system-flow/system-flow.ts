import { Component, input, linkedSignal } from '@angular/core';
import type { Diagram } from '../../../app/content/content-models';

@Component({
  selector: 'app-system-flow',
  templateUrl: './system-flow.html',
  styleUrl: './system-flow.scss',
})
export class SystemFlow {
  readonly diagram = input.required<Diagram>();
  protected readonly selected = linkedSignal(() => {
    this.diagram();
    return 0;
  });
}
