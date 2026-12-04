# XPSYS-EPIC-01 implementation report

The public Angular application is now an engineering information site. It has five primary destinations and shared templates for project workspaces and publications. A typed public catalog drives navigation, featured content, project tabs, measurements and related publications. The site consumes the XpSys Component Library package and retains the Cloudflare Worker, existing ASP.NET endpoints, branding and legal destinations.

## Implementation status

| Status | Scope |
| --- | --- |
| Implemented | Public shell, five primary pages, two project workspaces, typed public content and validation, library integration, reason-based contact, migration and not-found handling, metadata and prerendering. |
| Available when content is supplied | Publication pages and related project views, recently dated developments, additional statistics, additional gallery assets and planned milestones. Their optional sections remain hidden until populated. |
| Requires owner input | Final company wording approval, first public publications, additional verified datasets and release dates, and clearance for production screenshots. |
| Environment-dependent | Direct callback API delivery requires the already established API origin and persistence. WhatsApp and direct email use existing destinations. |
| Outside this release | Production publication, CMS, account and customer portal features, future marketplace or library capabilities. |

## Discovery and migration decisions

| Existing area | Decision |
| --- | --- |
| Angular 22.1 standalone app and static build | Keep the application framework and delivery model. Move to Angular 22.3 to satisfy the component library’s actual peer requirements. |
| Original header, footer and duplicated navigation | Replace with a five-item responsive shell and compact footer. Keep the original logo and existing legal destinations. |
| Commercial products, offering pages, pricing, calculators and industries | Remove frontend routes, feature code, tests and promotional assets. Migrate Help Me’s project identity and relevant routes. |
| Existing insight categories and stub rendering | Migrate relevant index URLs to Insights and replace the placeholders with typed authoring and article rendering. No verified public article body was found in the previous site. |
| Company sales, partnership and careers copy | Replace with the supplied company direction. Retain useful company URLs as redirects to equivalent content or contact. |
| General contact preview and real managed contact delivery | Replace the preview form with a real WhatsApp handoff. Migrate the callback integration. Retain the working backend endpoints and server validation for existing callers. |
| Privacy, terms, accessibility, sitemap and brand files | Retain policies and brand sources. Update the shell, page semantics and sitemap for the information site. |
| Cloudflare and server infrastructure | Retain the host routes, assets binding, API proxy, and server configuration. Finalize static redirect and not-found assets. |
| Legacy Tailwind styles and local presentation primitives | Remove the old Tailwind and IBM Plex Mono dependencies and local commercial UI. Use library tokens with scoped editorial composition and established Geist fonts. |

## Route inventory

| Kind | Routes |
| --- | --- |
| Primary | `/`, `/insights`, `/projects`, `/company`, `/contact` |
| Project workspaces | `/projects/help-me-namibia`, `/projects/xpsys-component-library` |
| Publications | `/insights/<slug>` for each published record. The initial collection is empty. |
| Legal and utility | `/legal/privacy`, `/legal/terms`, `/legal/accessibility`, `/sitemap` |
| Missing pages | A shared not-found view, emitted as `404.html` for production HTTP 404 responses. |

The migration table generates both Angular redirects and Cloudflare static 301 rules. The Worker asset configuration serves the branded fallback with an HTTP 404 status. [Cloudflare static redirects](https://developers.cloudflare.com/workers/static-assets/redirects/) and [custom 404 pages](https://developers.cloudflare.com/workers/static-assets/routing/static-site-generation/).

| Redirected legacy path | Destination |
| --- | --- |
| `/products` | `/projects` |
| `/products/help-me` | `/projects/help-me-namibia` |
| `/products/help-me/how-it-works` | `/projects/help-me-namibia?tab=architecture` |
| `/products/help-me/roadmap` | `/projects/help-me-namibia?tab=roadmap` |
| `/insights/articles`, `/insights/blog`, `/insights/research`, `/insights/reports` | `/insights` |
| `/company/about`, `/company/how-we-work`, `/company/principles`, `/company/engineering-philosophy` | `/company` |
| `/company/partners/partner-with-us` | `/contact` |
| `/legal/cookies` | `/legal/privacy` |

Other former commercial and promotional addresses resolve to the not-found view. This includes the Services, Managed Services, Industries, Engineering, Resources, Documentation and Case Studies trees. The Clinic OS and Pharmacy OS microsites, non-mapped Help Me product pages, historical company detail and recruiting paths and obsolete Insights news route also return 404.

## File inventory

- `frontend/src/app/app.routes.ts` binds public catalog entries to lazy routes. `route-migrations.ts` is the shared migration table.
- `frontend/src/app/content/` defines the public catalog, typed content blocks, publication filters, relationship lookup and validation.
- `frontend/src/app/features/projects/` and `frontend/src/app/features/insights/` render project directories, workspaces, publication filtering and the article template.
- `frontend/src/features/home/` presents selected records. `frontend/src/app/features/company/` and `frontend/src/app/features/contact/` implement Company and Contact.
- `frontend/src/layout/` contains the retained shell locations and new navigation. `frontend/src/shared/components/` contains the six compositions that are used across features.
- `frontend/vendor/ui-angular-0.0.1.tgz`, `frontend/package.json`, its lockfile and `angular.json` define reproducible library consumption. `styles.scss` configures semantic theme values.
- `frontend/scripts/finalize-static.mjs` emits host migration rules and the 404 asset after Angular prerenders. `wrangler.jsonc` declares URL and missing-page handling.
- Legacy frontend routes, commercial feature modules, duplicate feature trees, placeholder services and unused visual components were removed from the implementation worktree. The original website worktree, including its local homepage edit, and the component-library checkout were kept separate.

## Component library utilisation

| Website feature | Library API | Usage | Local adaptation |
| --- | --- | --- | --- |
| Site theme | `ui-angular/styles.css` and Technical profile | Semantic surfaces, controls, typography, focus and motion | Existing Geist fonts and brand overrides on library tokens |
| Project and article navigation | `XpsysBreadcrumbComponent` | Path to Home, parent area and current record | Angular Router links for the flat global header |
| Workspace tabs | `XpsysTabsComponent` | Keyboard-accessible tab list, panels and selected state | Catalog-driven visibility and query-string synchronization |
| Project, roadmap | `XpsysBadgeComponent` | Text status and visible grouping | Accessible ordered milestone composition |
| Comparison and matrix | `XpsysChartComponent`, `XpsysTableComponent` | Labelled bars and scrollable table viewport | Typed metadata and labelled numeric heatmap |
| Research reading | `XpsysCodeBlockComponent`, `XpsysTableComponent`, `XpsysAlertComponent` | Code, structured comparisons and callouts | Typed article sections and media captions |
| Insights filters and feedback | `XpsysInputComponent`, `XpsysNativeSelectComponent`, `XpsysButtonComponent`, `XpsysEmptyComponent` | Search, filtering, reset and empty states | Publication index and filter state |
| Contact | `XpsysNativeSelectComponent`, `XpsysButtonComponent`, `XpsysAlertComponent` | Reason selection, submission, loading and response feedback | Existing callback endpoint and accessible reactive form fields |
| Engineering flows | Technical theme tokens | Consistent visual appearance and focus | Small HTML diagram composition while library diagram exports lack data inputs |

See [Architecture, authoring and library gaps](INFORMATION-SITE.md) for the component upgrade and migration procedure.

## Initial content inventory

- **Help Me Namibia.** Project description, objectives, public application boundaries, two roadmap milestones and existing branded design artwork. The architecture is based on the marketplace repository overview and its customer, provider and operations project layout.
- **XpSys Component Library.** Project description, objectives, token-to-application architecture, two milestones and a measured comparison of the installed package contents. The package snapshot records exact file sizes and their limitations.
- **Publications.** No approved publication records were found. The public site has an empty-state view, and test fixtures cover the publication route and associations.
- **Media and dates.** The Help Me project artwork is an existing design asset. Application screenshots, real marketplace activity, accessibility or performance benchmarks and dated releases await owner-cleared source material. The roadmap uses the repository evidence for state without supplying guessed completion dates.

## Acceptance mapping

| Criteria | Implementation evidence |
| --- | --- |
| Five navigable areas, legacy cleanup and retained integrations | Route table, header and footer tests, project routing tests, Cloudflare static asset inspection, original .NET and Worker tests. |
| Library foundation, reusable APIs and documented gaps | Local package and lockfile, Angular stylesheet integration, project tabs, library form controls and chart tests. |
| Single public content source, associations and data integrity | Catalog, content validation and search tests, public versus fixture-only authoring guidance. |
| Help Me and library workspaces, optional tab visibility and direct links | Workspace route and tab tests, shared workspace, per-project data, local browser deep-link and history check. |
| Responsive brand direction, technical information and accessible navigation | Technical light and dark token scopes, CSS grids, labelled figures, skip link and responsive browser review. |
| Search, contact action and feedback states | Publication filtering and empty-state tests, mock callback success and failure, and browser draft validation. |
| Safety and change boundaries | Typed catalog with safe URLs, no arbitrary article HTML, no private metrics, preserved backend contracts and separate worktrees. |

## Architectural decisions

- The supported Angular package artifact is pinned locally because the supplied library did not establish a registry release as this site’s dependency. The npm lock and recorded hash identify the exact package used.
- Project tab state uses a query parameter so a bookmarked tab works while all tabs share the same canonical project page. Only approved projects and publications become concrete prerendered routes.
- Static typed content fits the initial catalog and existing delivery stack. Content enters the app only from the public catalog. Drafts are stored outside the build inputs.
- The original general contact screen had no live submission. The updated form preserves the real WhatsApp flow and keeps API submission available for the supported callback contract.
- The implementation is on the local `codex/xpsys-epic-01` worktree, based on the website’s Version 2 feature branch. Company language is ready for owner review before any production release.

## Validation evidence

### Dependency, build and type checks

| Check | Result |
| --- | --- |
| Root `npm ci --offline --no-audit --no-fund` | Installed the existing Worker dependencies. |
| Frontend `npm ci --prefer-offline --no-audit --no-fund` in a clean directory | Installed the locked Angular and `ui-angular` package set. Verified the vendor SHA-256 against the recorded artifact. npm reported its default native install-script policy, and the platform binaries required for the build were available. |
| `tsc --noEmit -p tsconfig.app.json` and `tsc --noEmit -p tsconfig.spec.json` | Passed for the application and test sources. |
| `ng build --configuration development --output-path dist/qa-development` | Passed and prerendered 26 routes. |
| Root `npm run build` | Passed in the implementation worktree. Prerendered 26 routes, comprising 11 indexable pages, a fallback and 14 legacy redirect routes. The initial production bundle was 373.68 kB raw and 102.59 kB estimated transfer. The .NET build reported zero warnings and zero errors. |
| Prerendered HTML and generated asset audit | Verified canonical, title, description and a single H1 on all 11 indexable pages, a noindex fallback and 28 static redirect rules covering both slash forms. |
| `git diff --check` | Passed. |

The dependency validation recovered from an offline cache miss using the registry. A temporary cross-volume dependency junction broke Angular’s font URL resolution, so the final build used dependencies on the worktree’s volume. The first navigation test revealed that relative redirects could drop the tab query. The route now returns an absolute `UrlTree` for those destinations.

### Automated tests

| Check | Result |
| --- | --- |
| Frontend Angular/Vitest | 31 tests passed across 14 files. The same suite also passed in the clean dependency checkout. |
| Cloudflare Worker | 3 tests passed for the existing API forwarding and static asset behavior. |
| ASP.NET backend | 12 tests passed across Domain, Application, Infrastructure and API suites. |

The frontend suite covers shell navigation, all primary routes, publication fixtures and filtering, catalog relationships, tab availability and deep links, missing routes, stable calendar dates and contact validation. Callback success and failure are exercised through the HTTP testing backend. No live contact message was sent during testing.

The first combined run on the Windows worktree timed out in a single test that navigated every lazy public route. Each route now has its own test. A later default-concurrency run hit Vitest worker startup timeouts on the host. The verification rerun caps Vitest at two workers using `VITEST_MAX_WORKERS` for that process.

### Browser and accessibility checks

Playwright against local Wrangler completed at 320, 375, 768, 1024, 1440 and 1920 CSS pixels across seven representative routes. It checked canonical URLs, headings, image loading, overflow, the five-link mobile row, date rendering and artwork bounds. Keyboard tab navigation, refresh, Back and Forward, skip-to-content, form validation and the WhatsApp handoff all passed. Direct requests verified a legacy 301 with the destination tab query and three representative HTTP 404 responses. No runtime or hydration errors were observed, and the automated axe checks at 320 and 1440 CSS pixels reported zero violations. Screenshots were captured from the final build.

The narrow screenshot review caught artwork extending below its frame, a wrapped diagram label and a calendar date shifting across time zones. The final browser run verified the spacing, fixed frame and stable calendar-date output.

### Checks outside this environment

The repository provides no lint target. Production callback persistence and delivery remain environment-dependent, and this worktree has not been deployed. Automated accessibility checks cover the sampled states and do not establish WCAG certification.

## Remaining work

Owner-approved company copy, publishable research and engineering articles, additional measured project data, dated releases and cleared application captures can be added through the catalog. The initial site includes one measured package dataset and the artwork already present in the original website. The library gaps are tracked in the authoring guide. A registry-backed package release can replace the local artifact when one is available.
