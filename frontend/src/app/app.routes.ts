import { inject } from '@angular/core';
import { Router, type Route, type Routes } from '@angular/router';
import { catalog } from './content/public-catalog';
import { validateCatalog } from './content/content-index';
import { legacyRedirects } from './route-migrations';

export { legacyRedirects } from './route-migrations';

const brand = ' | Expert Systems Technology';
const errors = validateCatalog(catalog);
if (errors.length) throw new Error('Invalid public content: ' + errors.join('; '));

const loadProject = () => import('./features/projects/pages/project-workspace/project-workspace').then((page) => page.ProjectWorkspace);
const loadPublication = () => import('./features/insights/pages/publication/publication').then((page) => page.PublicationPage);
const loadLegal = () => import('./features/legal/pages/legal-page/legal-page').then((page) => page.LegalPage);
const loadNotFound = () => import('./features/not-found/not-found').then((page) => page.NotFound);

export const publicNavigation = [
  { label: 'Home', url: '/' },
  { label: 'Insights', url: '/insights' },
  { label: 'Projects', url: '/projects' },
  { label: 'Company', url: '/company' },
  { label: 'Contact', url: '/contact' },
] as const;

const notFound = {
  title: 'Page not found' + brand,
  data: { description: 'The requested Expert Systems Technology page could not be found.', noindex: true },
  loadComponent: loadNotFound,
};

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    title: 'Expert Systems Technology | Engineering, projects and research',
    data: { description: 'Explore what Expert Systems Technology is building in Namibia through its engineering projects, research and technical insights.' },
    loadComponent: () => import('../features/home/pages/home/home').then((page) => page.Home),
  },
  {
    path: 'insights',
    title: 'Insights' + brand,
    data: { description: 'Browse technical publications, research, system designs and engineering notes from Expert Systems Technology.' },
    loadComponent: () => import('./features/insights/pages/insights/insights').then((page) => page.Insights),
  },
  ...catalog.publications.map((publication): Route => ({
    path: 'insights/' + publication.slug,
    title: publication.title + brand,
    data: { publication, description: publication.abstract, publicationType: 'article' },
    loadComponent: loadPublication,
  })),
  {
    path: 'projects',
    title: 'Projects' + brand,
    data: { description: 'Explore Help Me Namibia, the XpSys Component Library and the engineering behind each project.' },
    loadComponent: () => import('./features/projects/pages/projects/projects').then((page) => page.Projects),
  },
  ...catalog.projects.map((project): Route => ({
    path: 'projects/' + project.slug,
    title: project.name + brand,
    data: { project, description: project.summary },
    loadComponent: loadProject,
  })),
  {
    path: 'company',
    title: 'Company' + brand,
    data: { description: 'Read about the purpose, engineering philosophy and principles of Expert Systems Technology in Namibia.' },
    loadComponent: () => import('./features/company/pages/company/company').then((page) => page.Company),
  },
  {
    path: 'contact',
    title: 'Contact' + brand,
    data: { description: 'Contact Expert Systems Technology about a project, publication, technical collaboration or support request.' },
    loadComponent: () => import('./features/contact/pages/contact/contact').then((page) => page.Contact),
  },
  {
    path: 'legal/privacy',
    title: 'Privacy Notice' + brand,
    data: { policy: 'privacy', description: 'How Expert Systems Technology collects, uses, protects and retains information submitted through this website.' },
    loadComponent: loadLegal,
  },
  {
    path: 'legal/terms',
    title: 'Website Terms' + brand,
    data: { policy: 'terms', description: 'Terms that apply when using the Expert Systems Technology public website and submitting an enquiry.' },
    loadComponent: loadLegal,
  },
  {
    path: 'legal/accessibility',
    title: 'Accessibility' + brand,
    data: { policy: 'accessibility', description: 'The website’s accessibility approach and how to share accessibility feedback.' },
    loadComponent: loadLegal,
  },
  {
    path: 'sitemap',
    title: 'Sitemap' + brand,
    data: { description: 'Find the public project, publication, company and legal pages on the Expert Systems Technology website.' },
    loadComponent: () => import('./features/legal/pages/sitemap/sitemap').then((page) => page.Sitemap),
  },
  ...Object.entries(legacyRedirects).map(([path, destination]): Route => ({
    path,
    pathMatch: 'full',
    redirectTo: destination.includes('?') ? () => inject(Router).parseUrl('/' + destination) : destination,
  })),
  { path: '404', ...notFound },
  { path: '**', ...notFound },
];
