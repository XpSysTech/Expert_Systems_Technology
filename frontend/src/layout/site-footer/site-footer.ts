import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { publicNavigation } from '../../app/app.routes';

@Component({
  imports: [RouterLink],
  selector: 'app-site-footer',
  styleUrl: './site-footer.scss',
  templateUrl: './site-footer.html',
})
export class SiteFooter {
  protected readonly year = new Date().getUTCFullYear();
  protected readonly navigation = publicNavigation;
}
