import { catalog } from './public-catalog';
import { filterPublications, projectContent, safeReference, validateCatalog } from './content-index';
import type { Publication } from './content-models';
import { workspaceTabs } from '../features/projects/pages/project-workspace/project-workspace';

const shared: Publication = {
  id: 'test-shared',
  slug: 'test-shared',
  title: 'Structured marketplace requests',
  abstract: 'Documenting the workflow.',
  type: 'System Design',
  author: 'Test author',
  publishedAt: '2026-03-05',
  projectIds: ['HMN / 001', 'XCL / 002'],
  tags: ['Workflow'],
  sections: [{ id: 'context', title: 'Context', blocks: [{ kind: 'prose', paragraphs: ['Fixture only'] }] }],
};

const newer: Publication = {
  ...shared,
  id: 'test-newer',
  slug: 'test-newer',
  title: 'Tracking marketplace work',
  publishedAt: '2026-06-14',
  type: 'Engineering Note',
  projectIds: ['HMN / 001'],
  tags: ['Operations'],
};

describe('public content', () => {
  it('has unique valid records and no dangling relationships', () => {
    expect(validateCatalog(catalog)).toEqual([]);
    expect(validateCatalog({ ...catalog, publications: [shared, newer] })).toEqual([]);
    expect(validateCatalog({ ...catalog, publications: [shared, shared] })).toContain('Invalid or duplicate publication ID');
    expect(validateCatalog({ ...catalog, publications: [{ ...shared, projectIds: ['unknown'] }] }))
      .toContain('test-shared references missing unknown');
  });

  it('filters jointly and returns the same canonical publication for both projects', () => {
    const publications = [shared, newer];
    const source = { ...catalog, publications };
    expect(filterPublications(publications, { search: '  MARKETPLACE ', type: '', projectId: '', topic: '' }))
      .toEqual([newer, shared]);
    expect(filterPublications(publications, {
      search: 'structured workflow', type: 'System Design', projectId: 'XCL / 002', topic: 'Workflow',
    })).toEqual([shared]);
    expect(filterPublications(publications, {
      search: 'structured', type: 'Research', projectId: '', topic: '',
    })).toEqual([]);
    const [helpMe, library] = catalog.projects;
    expect(projectContent(helpMe, source).publications[1]).toBe(shared);
    expect(projectContent(library, source).publications[0]).toBe(shared);
    expect(projectContent(library).publications).toEqual([]);
  });

  it('offers only tabs with useful public content', () => {
    const [helpMe, library] = catalog.projects;
    expect(workspaceTabs(helpMe, projectContent(helpMe)).map((tab) => tab.id))
      .toEqual(['overview', 'architecture', 'roadmap', 'gallery']);
    expect(workspaceTabs(library, projectContent(library)).map((tab) => tab.id))
      .toEqual(['overview', 'architecture', 'statistics', 'roadmap']);
    expect(workspaceTabs(helpMe, projectContent(helpMe, { ...catalog, publications: [shared] })))
      .toContainEqual({ id: 'insights', label: 'Insights' });
  });

  it('rejects unsafe links and future publication dates', () => {
    expect(safeReference('javascript:alert(1)')).toBe(false);
    expect(safeReference('//other.example/reference')).toBe(false);
    expect(safeReference('/\t/other.example/reference')).toBe(false);
    expect(safeReference('https://test@other.example/reference')).toBe(false);
    expect(safeReference('https://example.org/reference')).toBe(true);
    expect(safeReference('/projects/help-me-namibia')).toBe(true);
    expect(validateCatalog({ ...catalog, publications: [{ ...shared, publishedAt: '2099-01-01' }] }))
      .toContain('test-shared has a future publication date');
  });
});
