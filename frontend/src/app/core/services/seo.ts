import { DOCUMENT } from '@angular/common';
import { inject, Injectable } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import type { ActivatedRouteSnapshot } from '@angular/router';

const PUBLIC_ORIGIN = 'https://www.xpsystech.com';

interface SeoRouteSnapshot {
  readonly data: Readonly<Record<string, unknown>>;
  readonly firstChild: ActivatedRouteSnapshot | null;
  readonly title?: string;
}

@Injectable({ providedIn: 'root' })
export class Seo {
  private readonly document = inject(DOCUMENT);
  private readonly meta = inject(Meta);
  private readonly title = inject(Title);

  apply(route: SeoRouteSnapshot, navigationUrl: string): void {
    const activeRoute = this.deepestRoute(route);
    const title = activeRoute.title;
    const description = activeRoute.data['description'];
    const canonical = this.canonicalFor(navigationUrl);

    if (title) {
      this.title.setTitle(title);
      this.meta.updateTag({ property: 'og:title', content: title });
      this.meta.updateTag({ name: 'twitter:title', content: title });
    }
    if (typeof description === 'string') {
      this.meta.updateTag({ name: 'description', content: description });
      this.meta.updateTag({ property: 'og:description', content: description });
      this.meta.updateTag({ name: 'twitter:description', content: description });
    }

    this.meta.updateTag({ property: 'og:url', content: canonical });
    this.meta.updateTag({ property: 'og:type', content: activeRoute.data['publicationType'] === 'article' ? 'article' : 'website' });
    if (activeRoute.data['noindex'] === true) {
      this.meta.updateTag({ name: 'robots', content: 'noindex' });
    } else {
      this.meta.removeTag('name="robots"');
    }
    this.setCanonical(canonical);
  }

  canonicalFor(navigationUrl: string): string {
    const path = navigationUrl.split(/[?#]/, 1)[0] || '/';
    const normalizedPath = path === '/' ? '/' : path.replace(/\/+$/, '');
    return PUBLIC_ORIGIN + (normalizedPath.startsWith('/') ? normalizedPath : '/' + normalizedPath);
  }

  private deepestRoute(route: SeoRouteSnapshot): SeoRouteSnapshot {
    let current = route;
    while (current.firstChild) current = current.firstChild;
    return current;
  }

  private setCanonical(url: string): void {
    let canonical = this.document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = this.document.createElement('link');
      canonical.rel = 'canonical';
      this.document.head.appendChild(canonical);
    }
    canonical.href = url;
  }
}
