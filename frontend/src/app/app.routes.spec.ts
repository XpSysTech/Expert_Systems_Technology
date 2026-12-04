import { provideHttpClient } from '@angular/common/http';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { publicNavigation, routes } from './app.routes';
import { catalog } from './content/public-catalog';
import type { Publication } from './content/content-models';

const example: Publication = {
  id: 'publication-test',
  slug: 'publication-test',
  title: 'Testing publication rendering',
  type: 'Engineering Note',
  author: 'Example author',
  abstract: 'A fixture for publication routing.',
  publishedAt: '2026-01-07',
  projectIds: ['HMN / 001'],
  tags: ['Testing'],
  sections: [{
    id: 'method', title: 'Method', blocks: [
      { kind: 'prose', paragraphs: ['A fixture body for the canonical article route.'] },
      { kind: 'dataset', datasetId: 'xcl-package-contents' },
      { kind: 'table', headers: ['Stage', 'Outcome'], rows: [['Build', 'HTML']] },
    ],
  }],
};

describe('public website routes', () => {
  beforeEach(() => TestBed.configureTestingModule({
    providers: [
      provideHttpClient(),
      provideRouter([
        {
          path: 'insights/' + example.slug,
          title: example.title,
          data: { publication: example, description: example.abstract },
          loadComponent: () => import('./features/insights/pages/publication/publication').then((module) => module.PublicationPage),
        },
        ...routes,
      ]),
    ],
  }));

  const publishedPaths = [
    ...publicNavigation.map((item) => item.url),
    ...catalog.projects.map((item) => '/projects/' + item.slug),
  ];

  it.each(publishedPaths)('gives %s a single heading and route-specific metadata', async (path) => {
    const harness = await RouterTestingHarness.create(path);
    expect(harness.routeNativeElement?.querySelectorAll('h1')).toHaveLength(1);
    const route = routes.find((item) => item.path === path.slice(1));
    expect(typeof route?.title).toBe('string');
    expect(String(route?.data?.['description']).length).toBeGreaterThan(30);
  });

  it('shows an empty state and omits filters when there are no public insights', async () => {
    const harness = await RouterTestingHarness.create('/insights');
    expect(harness.routeNativeElement?.textContent).toContain('No publications yet');
    expect(harness.routeNativeElement?.querySelector('[role="search"]')).toBeNull();
  });

  it('can render a canonical publication with structured blocks and related project links', async () => {
    const harness = await RouterTestingHarness.create('/insights/publication-test');
    expect(harness.routeNativeElement?.querySelector('h1')?.textContent).toContain(example.title);
    expect(harness.routeNativeElement?.querySelector('xpsys-chart')).toBeTruthy();
    expect(harness.routeNativeElement?.querySelector('xpsys-table table')?.textContent).toContain('HTML');
    expect(harness.routeNativeElement?.querySelector('a[href="/projects/help-me-namibia"]')).toBeTruthy();
  });

  it('deep-links project tabs and falls back for unknown or unpublished tab IDs', async () => {
    const harness = await RouterTestingHarness.create('/projects/help-me-namibia?tab=architecture');
    const selected = () => harness.routeNativeElement?.querySelector('[role="tab"][aria-selected="true"]')?.textContent?.trim();
    expect(selected()).toBe('Architecture');
    await harness.navigateByUrl('/projects/help-me-namibia?tab=statistics');
    expect(selected()).toBe('Overview');
    await harness.navigateByUrl('/projects/xpsys-component-library?tab=statistics');
    expect(selected()).toBe('Statistics');
  });

  it('migrates Help Me by topic and resolves removed and unknown routes to the not-found page', async () => {
    const harness = await RouterTestingHarness.create('/products/help-me/roadmap');
    expect(TestBed.inject(Router).url).toBe('/projects/help-me-namibia?tab=roadmap');

    for (const path of ['/projects/missing', '/insights/missing', '/services/managed-web-services', '/products/pharmacy-os']) {
      await harness.navigateByUrl(path);
      expect(harness.routeNativeElement?.querySelector('h1')?.textContent).toBe('Page not found');
    }
  });
});
