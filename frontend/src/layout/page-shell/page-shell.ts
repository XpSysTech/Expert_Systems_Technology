import { Component, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';
import { Seo } from '../../app/core/services/seo';
import { SiteFooter } from '../site-footer/site-footer';
import { SiteHeader } from '../site-header/site-header';

@Component({
  imports: [RouterOutlet, SiteFooter, SiteHeader],
  selector: 'app-page-shell',
  styleUrl: './page-shell.scss',
  templateUrl: './page-shell.html',
})
export class PageShell {
  private readonly router = inject(Router);
  private readonly seo = inject(Seo);

  constructor() {
    this.router.events.pipe(
      filter((event) => event instanceof NavigationEnd),
      takeUntilDestroyed(),
    ).subscribe((event) => this.seo.apply(this.router.routerState.snapshot.root, event.urlAfterRedirects));
  }

  protected skip(event: Event, main: HTMLElement): void {
    event.preventDefault();
    main.focus();
    main.scrollIntoView();
  }
}
