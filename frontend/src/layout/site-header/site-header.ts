import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { publicNavigation } from '../../app/app.routes';

@Component({
  imports: [RouterLink, RouterLinkActive],
  selector: 'app-site-header',
  styleUrl: './site-header.scss',
  templateUrl: './site-header.html',
})
export class SiteHeader {
  protected readonly navigation = publicNavigation;
}
