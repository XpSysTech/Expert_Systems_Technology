import type { Project, Publication, PublicCatalog } from './content-models';
import { catalog } from './public-catalog';

export const projectPath = (project: Project): string => '/projects/' + project.slug;
export const publicationPath = (publication: Publication): string => '/insights/' + publication.slug;

export function newestPublications(publications: readonly Publication[]): readonly Publication[] {
  return [...publications].sort((first, second) => second.publishedAt.localeCompare(first.publishedAt));
}

export function filterPublications(
  publications: readonly Publication[],
  filters: { readonly search: string; readonly type: string; readonly projectId: string; readonly topic: string },
): readonly Publication[] {
  const terms = filters.search.toLowerCase().trim().split(/\s+/).filter(Boolean);
  return newestPublications(publications.filter((item) => {
    const searchable = [item.title, item.abstract, item.author, item.type, ...item.tags].join(' ').toLowerCase();
    return (!filters.type || filters.type === item.type)
      && (!filters.projectId || item.projectIds.includes(filters.projectId))
      && (!filters.topic || item.tags.includes(filters.topic))
      && terms.every((term) => searchable.includes(term));
  }));
}

export const projectContent = (project: Project, source = catalog) => ({
  publications: newestPublications(source.publications.filter((item) => item.projectIds.includes(project.id))),
  media: source.media.filter((item) => item.projectId === project.id && item.showInGallery),
  datasets: source.datasets.filter((item) => item.projectId === project.id),
  milestones: source.milestones.filter((item) => item.projectId === project.id),
});

export function safeReference(url: string): boolean {
  if (url.trim() !== url || /[\u0000-\u001f\u007f]/.test(url)) return false;
  if (url.startsWith('/') && !url.startsWith('//') && !url.includes('\\')) return true;
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' && !parsed.username && !parsed.password;
  } catch {
    return false;
  }
}

export function validateCatalog(source: PublicCatalog): readonly string[] {
  const problems: string[] = [];
  const ids = (label: string, entries: readonly { readonly id: string }[]): Set<string> => {
    const values = new Set(entries.map((entry) => entry.id));
    if (values.size !== entries.length || values.has('')) problems.push('Invalid or duplicate ' + label + ' ID');
    return values;
  };
  const projectIds = ids('project', source.projects);
  const publicationIds = ids('publication', source.publications);
  const datasetIds = ids('dataset', source.datasets);
  const milestoneIds = ids('milestone', source.milestones);
  const mediaIds = ids('media', source.media);

  function checkReferences(owner: string, valid: ReadonlySet<string>, references: readonly string[]): void {
    for (const reference of references) {
      if (!valid.has(reference)) problems.push(owner + ' references missing ' + reference);
    }
  }

  for (const entries of [source.projects, source.publications]) {
    const slugs = entries.map((item) => item.slug);
    if (new Set(slugs).size !== slugs.length || slugs.some((slug) => !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug))) {
      problems.push('Invalid or duplicate content slug');
    }
  }
  for (const project of source.projects) {
    if (project.featuredMediaId) checkReferences(project.id, mediaIds, [project.featuredMediaId]);
    if (project.links?.some((link) => !safeReference(link.url))) problems.push(project.id + ' has an unsafe URL');
  }
  for (const item of source.publications) {
    checkReferences(item.id, projectIds, item.projectIds);
    checkReferences(item.id, publicationIds, item.relatedPublicationIds ?? []);
    if (item.coverMediaId) checkReferences(item.id, mediaIds, [item.coverMediaId]);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(item.publishedAt) || Number.isNaN(Date.parse(item.publishedAt))) {
      problems.push(item.id + ' has an invalid publication date');
    } else if (Date.parse(item.publishedAt) > Date.now()) {
      problems.push(item.id + ' has a future publication date');
    }
    if (item.references?.some((link) => !safeReference(link.url))) problems.push(item.id + ' has an unsafe reference');
    ids('publication section', item.sections);
    for (const section of item.sections) {
      for (const block of section.blocks) {
        if (block.kind === 'figure') checkReferences(item.id, mediaIds, [block.mediaId]);
        if (block.kind === 'dataset') checkReferences(item.id, datasetIds, [block.datasetId]);
        if (block.kind === 'timeline') checkReferences(item.id, milestoneIds, block.milestoneIds);
      }
    }
  }
  for (const dataset of source.datasets) {
    checkReferences(dataset.id, projectIds, [dataset.projectId]);
    if (dataset.kind === 'comparison' && (!dataset.values.length || dataset.values.some((item) => !Number.isFinite(item.value) || item.value < 0))) {
      problems.push(dataset.id + ' has invalid comparison values');
    }
    if (dataset.kind === 'matrix' && (!dataset.columns.length || !dataset.rows.length ||
      dataset.rows.some((row) => row.values.length !== dataset.columns.length || row.values.some((value) => !Number.isFinite(value))))) {
      problems.push(dataset.id + ' has an invalid matrix');
    }
  }
  for (const milestone of source.milestones) {
    checkReferences(milestone.id, projectIds, [milestone.projectId]);
    checkReferences(milestone.id, milestoneIds, milestone.dependsOn ?? []);
    checkReferences(milestone.id, publicationIds, milestone.publicationIds ?? []);
    if (milestone.completedAt && milestone.status !== 'Completed') problems.push(milestone.id + ' has an inconsistent completion date');
  }
  for (const media of source.media) {
    if (media.projectId) checkReferences(media.id, projectIds, [media.projectId]);
    if (!safeReference(media.src) || !media.src.startsWith('/') || !media.alt.trim() || media.width <= 0 || media.height <= 0) {
      problems.push(media.id + ' has invalid media metadata');
    }
  }
  return problems;
}
