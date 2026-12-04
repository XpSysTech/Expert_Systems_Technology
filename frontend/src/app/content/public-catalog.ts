import type { Diagram, PublicCatalog } from './content-models';

export const engineeringCycle: Diagram = {
  title: 'The engineering cycle',
  summary: 'Measurements inform what we observe next. Each pass through the cycle changes what we know.',
  steps: [
    { label: 'Observe', detail: 'Study the work where it happens.' },
    { label: 'Understand', detail: 'Identify the constraints and questions that matter.' },
    { label: 'Design', detail: 'Choose a structure that answers those questions.' },
    { label: 'Build', detail: 'Turn the design into a working system.' },
    { label: 'Measure', detail: 'Compare the result with what the system needs to do.' },
    { label: 'Refine', detail: 'Use what we learned to improve the next iteration.' },
  ],
};

export const sitePurpose = {
  title: 'Built through curiosity, discipline and engineering.',
  summary: 'We start with practical challenges and work through research, experimentation and the deliberate construction of systems.',
};

export const catalog: PublicCatalog = {
  projects: [
    {
      id: 'HMN / 001',
      slug: 'help-me-namibia',
      name: 'Help Me Namibia',
      classification: 'Digital marketplace',
      status: 'In development',
      summary: 'A Namibian marketplace being built to connect customers with local service providers.',
      description: [
        'Help Me Namibia is designed around a basic problem: finding a local service and communicating what work is needed. The project brings discovery, customer requests and provider workflows into one marketplace.',
        'The repository includes separate customer, provider and operations applications. Their presence in the codebase describes the project’s structure and development scope.',
      ],
      objectives: [
        'Help customers discover services and describe the work they need.',
        'Give providers a structured way to manage listings and respond to requests.',
        'Design a clear boundary between customer, provider and marketplace operations.',
      ],
      tags: ['Marketplaces', 'Service discovery', 'Workflow design'],
      featured: true,
      featuredMediaId: 'help-me-identity',
      architecture: {
        title: 'Marketplace application boundaries',
        summary: 'The customer, provider and operations applications share a marketplace API. The API is structured as a .NET modular monolith backed by PostgreSQL.',
        steps: [
          { label: 'Customer application', detail: 'Service discovery and customer-facing workflows.' },
          { label: 'Provider portal', detail: 'Provider-facing listing and request workflows.' },
          { label: 'Operations portal', detail: 'Marketplace operations workflows.' },
          { label: 'Shared marketplace API', detail: 'Application and domain modules with PostgreSQL persistence.' },
        ],
      },
    },
    {
      id: 'XCL / 002',
      slug: 'xpsys-component-library',
      name: 'XpSys Component Library',
      classification: 'Engineering infrastructure',
      status: 'In development',
      summary: 'Shared Angular components, design tokens and technical visualisations for building consistent interfaces.',
      description: [
        'The library provides shared UI components and theme tokens for Expert Systems Technology applications. Its Storybook catalog shows components and documents their maturity.',
        'This website uses the same Angular package to render navigation, project tabs, input controls and data visualisations.',
      ],
      objectives: [
        'Make shared interface behaviour available through documented Angular APIs.',
        'Apply the same semantic tokens across application themes.',
        'Communicate technical information with accessible, reusable components.',
      ],
      tags: ['Angular', 'Design tokens', 'Visualisation'],
      featured: true,
      architecture: {
        title: 'How the shared UI reaches an application',
        summary: 'Semantic tokens and UI components are exported through the Angular package. Storybook documents the components independently of the consuming website.',
        steps: [
          { label: 'Foundations', detail: 'Primitive and semantic tokens define the design roles.' },
          { label: 'Themes and components', detail: 'Profiles and modes configure UI primitives and technical components.' },
          { label: 'Angular package', detail: 'Applications import component APIs and the shared stylesheet.' },
          { label: 'Consumer applications', detail: 'The information site composes the imported components with its own content.' },
        ],
      },
    },
  ],
  publications: [],
  datasets: [
    {
      id: 'xcl-package-contents',
      projectId: 'XCL / 002',
      kind: 'comparison',
      title: 'What ships in the Angular package?',
      definition: 'Uncompressed file sizes by category in the XpSys library package used by this website.',
      source: 'XpSys Component Library ui-angular 0.0.1 package supplied for this site.',
      methodology: 'Read the archived sizes of the Angular module, source map and declarations. Sum the archived CSS file sizes.',
      period: 'Package snapshot measured 4 December 2026',
      updatedAt: '2026-12-04',
      unit: 'Bytes',
      interpretation: 'The module contains all library exports. Type declarations support development, and the source map supports debugging.',
      limitations: 'These files describe the package contents. Website transfer sizes depend on tree-shaking, bundling and compression.',
      classification: 'Package measurement',
      featured: true,
      values: [
        { label: 'Angular module', value: 509751 },
        { label: 'Source map', value: 271576 },
        { label: 'Type declarations', value: 82278 },
        { label: 'Styles and tokens', value: 10089 },
      ],
    },
  ],
  milestones: [
    {
      id: 'hmn-application-boundaries',
      projectId: 'HMN / 001',
      title: 'Establish the application boundaries',
      description: 'The repository contains customer, provider and operations applications and a shared marketplace API.',
      status: 'Completed',
    },
    {
      id: 'hmn-discovery-request',
      projectId: 'HMN / 001',
      title: 'Connect discovery and service requests',
      description: 'The current development focus covers service discovery, listing details and the request experience.',
      status: 'Current',
      dependsOn: ['hmn-application-boundaries'],
    },
    {
      id: 'xcl-foundations',
      projectId: 'XCL / 002',
      title: 'Build the token system and component catalog',
      description: 'The library includes semantic tokens, light and dark modes, visual profiles and a Storybook catalog.',
      status: 'Completed',
    },
    {
      id: 'xcl-site-consumer',
      projectId: 'XCL / 002',
      title: 'Use the library in the information site',
      description: 'The information site imports the Angular package and applies its themes, controls and chart primitives.',
      status: 'Completed',
      dependsOn: ['xcl-foundations'],
    },
  ],
  media: [
    {
      id: 'help-me-identity',
      projectId: 'HMN / 001',
      src: '/projects/help-me-identity.svg',
      alt: 'Help Me Namibia project identity',
      caption: 'Help Me Namibia project artwork from the original XpSys website.',
      kind: 'Design asset',
      attribution: 'Expert Systems Technology',
      width: 1218,
      height: 687,
      showInGallery: true,
    },
  ],
};
