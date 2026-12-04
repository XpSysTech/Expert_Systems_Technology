export type PublicationType =
  | 'Research'
  | 'Case Study'
  | 'System Design'
  | 'Engineering Note'
  | 'Experiment'
  | 'Analysis'
  | 'Technical Review'
  | 'Development Journal';

export interface ContentLink {
  readonly label: string;
  readonly url: string;
}

export interface Diagram {
  readonly title: string;
  readonly summary: string;
  readonly steps: readonly { readonly label: string; readonly detail: string }[];
}

export interface Project {
  readonly id: string;
  readonly slug: string;
  readonly name: string;
  readonly classification: string;
  readonly summary: string;
  readonly status: 'In development' | 'Experimental' | 'Available';
  readonly description: readonly string[];
  readonly objectives: readonly string[];
  readonly tags: readonly string[];
  readonly featured?: boolean;
  readonly featuredMediaId?: string;
  readonly architecture?: Diagram;
  readonly links?: readonly ContentLink[];
}

export interface Media {
  readonly id: string;
  readonly projectId?: string;
  readonly src: string;
  readonly alt: string;
  readonly caption: string;
  readonly kind: 'Screenshot' | 'Prototype' | 'Illustration' | 'Design asset';
  readonly width: number;
  readonly height: number;
  readonly capturedAt?: string;
  readonly attribution: string;
  readonly showInGallery?: boolean;
}

interface DatasetContext {
  readonly id: string;
  readonly projectId: string;
  readonly title: string;
  readonly definition: string;
  readonly source: string;
  readonly methodology: string;
  readonly period: string;
  readonly updatedAt: string;
  readonly unit: string;
  readonly interpretation: string;
  readonly limitations: string;
  readonly classification: 'Package measurement' | 'Lab benchmark' | 'Production measurement';
  readonly featured?: boolean;
}

export type Dataset = DatasetContext & (
  | { readonly kind: 'comparison'; readonly values: readonly { readonly label: string; readonly value: number }[] }
  | { readonly kind: 'matrix'; readonly columns: readonly string[]; readonly rows: readonly { readonly label: string; readonly values: readonly number[] }[] }
);

export interface Milestone {
  readonly id: string;
  readonly projectId: string;
  readonly title: string;
  readonly description: string;
  readonly status: 'Completed' | 'Current' | 'Planned';
  readonly targetDate?: string;
  readonly completedAt?: string;
  readonly dependsOn?: readonly string[];
  readonly publicationIds?: readonly string[];
}

export type ContentBlock =
  | { readonly kind: 'prose'; readonly paragraphs: readonly string[] }
  | { readonly kind: 'figure'; readonly mediaId: string }
  | { readonly kind: 'diagram'; readonly diagram: Diagram }
  | { readonly kind: 'dataset'; readonly datasetId: string }
  | { readonly kind: 'code'; readonly language: string; readonly source: string }
  | { readonly kind: 'table'; readonly headers: readonly string[]; readonly rows: readonly (readonly string[])[] }
  | { readonly kind: 'callout'; readonly title: string; readonly text: string }
  | { readonly kind: 'timeline'; readonly milestoneIds: readonly string[] };

export interface Publication {
  readonly id: string;
  readonly slug: string;
  readonly title: string;
  readonly abstract: string;
  readonly type: PublicationType;
  readonly author: string;
  readonly publishedAt: string;
  readonly updatedAt?: string;
  readonly projectIds: readonly string[];
  readonly tags: readonly string[];
  readonly featured?: boolean;
  readonly coverMediaId?: string;
  readonly findings?: readonly string[];
  readonly conclusion?: string;
  readonly references?: readonly ContentLink[];
  readonly relatedPublicationIds?: readonly string[];
  readonly sections: readonly {
    readonly id: string;
    readonly title: string;
    readonly blocks: readonly ContentBlock[];
  }[];
}

export interface PublicCatalog {
  readonly projects: readonly Project[];
  readonly publications: readonly Publication[];
  readonly datasets: readonly Dataset[];
  readonly milestones: readonly Milestone[];
  readonly media: readonly Media[];
}
