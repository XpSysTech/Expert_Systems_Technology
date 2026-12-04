import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { engineeringCycle } from '../../../../content/public-catalog';
import { SystemFlow } from '../../../../../shared/components/system-flow/system-flow';

@Component({
  selector: 'app-company',
  imports: [RouterLink, SystemFlow],
  templateUrl: './company.html',
  styleUrl: './company.scss',
})
export class Company {
  protected readonly cycle = engineeringCycle;
}
