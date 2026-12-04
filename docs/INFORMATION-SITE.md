# XpSys information site

## Architecture

The Angular shell loads Home, Insights, Projects, Company, Contact, applicable legal pages and the sitemap. Each approved project or publication creates a lazy route from its catalog slug. The static production build prerenders those concrete routes with their own document metadata. The Workspace component selects the tabs from available material and persists the selection in the `tab` query parameter. Its canonical URL is the base project path. Missing or empty sections fall back to Overview.

Public content lives in `frontend/src/app/content/public-catalog.ts` and its shapes live in `content-models.ts`. Home, Project and Insights views read the same records. Route initialization validates identifiers, slugs, references, links and measurement shapes. Typed text and components render through Angular templates. Copy is escaped without a general HTML renderer.

## Content authoring

- **Project.** Add a uniquely identified entry to `catalog.projects`. Choose a stable public slug, provide a status, short summary, description and objectives, and attach architecture, artwork or links when cleared for release.
- **Tabs.** Overview is always present. Architecture reads the project’s diagram. Statistics, Roadmap, Insights and Gallery appear when related public records exist. Check the generated path and depth link after adding each tab.
- **Publication.** Add an approved record with a unique ID and slug, publication date, author, category, abstract and typed sections. Link it to one or more projects through `projectIds`. The global library, related project tabs and canonical detail URL then use the same record. Test dates and reference targets before publishing.
- **Sections.** Use prose paragraphs, vetted diagrams, image IDs, dataset IDs, tables, code examples, callouts or milestone IDs. Plain text and syntax-highlighted code cover the initial authoring needs. The site does not accept arbitrary HTML, scripts or iframes.
- **Dataset.** Add the project ID, source, method, period, update date, unit, interpretation and limitations with your real data. Comparison datasets use the library bar component. Matrix datasets use labelled values and a colour scale in the library table viewport.
- **Roadmap.** Add a milestone with a valid project ID and explicit Completed, Current or Planned state. Include a target or completion date only when known. Optional dependency and publication IDs link back to the same catalog.
- **Media.** Store owner-cleared images in `frontend/public/projects` and record dimensions, useful alt text, status, caption and attribution. Use `featuredMediaId` for cover artwork and `showInGallery` for material that belongs in the project gallery.
- **Homepage.** Set `featured` on the relevant project, publication or dataset. The recent changes feed reads publication dates and documented milestone completion dates. Empty optional homepage sections are omitted.
- **Unpublishing.** Remove the record from the public catalog and clean up related references and redirects. Remove the public asset if it should be withdrawn. Keep drafts and confidential media outside `frontend/src` and `frontend/public` and outside any build inputs. Visibility in a client component does not protect data that has entered a bundle.

## Component library

The package documentation supports installing the output of `npm run build:library` as a directory or tarball. The website uses the supplied `ui-angular` 0.0.1 snapshot in `frontend/vendor`, locked by npm integrity. The tarball carries SHA-256 `f3121cf65afd4b9aacb41b23c09501ba0164516668e16bd92f39174dbfc63c34`. The supplier checkout had work in progress, so this digest identifies the exact artifact independently of that checkout’s Git revision.

The library stylesheet is loaded from its public CSS entry. The site uses the Technical profile with a light canvas and scoped dark figures and footer. CSS applies the brand values to the same semantic tokens and uses Geist and Geist Mono for established typography. Local styles handle only layout, headings, content compositions and integration gaps.

To upgrade, obtain an approved source revision or package artifact. Run the library’s package build if needed, pack the result, replace the old tarball, update the website dependency and install so the lockfile tracks the new bytes. Verify the Angular peers, public inputs, token exports, package-size dataset and build and browser checks. Remove the old tarball after the site references the replacement. A trusted release registry or release asset can replace the checked-in artifact when available.

## Delivery

The previous general contact form displayed a preview confirmation without delivering a message. The new form prepares a message for visitors to review and send using the existing WhatsApp destination. Direct email uses the established `hello@xpsystech.com` address. The callback option can use the existing ASP.NET contract by providing `CALLBACK_API_ENABLED` as true in the contact route’s providers once the API origin and persistence are configured. The choice is optional and defaults to the existing WhatsApp delivery mode. After a failed API request the visitor can retry or explicitly open the prepared WhatsApp message. Managed web API endpoints are retained for existing clients.

## Component gap register

| Capability | Existing library API | Website composition and follow-up | Priority |
| --- | --- | --- | --- |
| Flat responsive navigation | NavigationMenu wraps each group in a disclosure and emits native links | Angular router links in a small wrapping landmark. Add a flat link mode that supports router activation. | Medium |
| Architecture and philosophy diagrams | Process flow and network diagram exports lack a data-input API in the supplied artifact | Semantic figure with labelled nodes and an explanation per selected node. Use a configured library diagram once it accepts real graph data. | High |
| Heatmap and roadmap | Heatmap and event timeline exports lack data-input APIs. Trace expects milliseconds. | Numeric heatmap using the table viewport and editorial milestone list with explicit states. Add a configurable heatmap and milestone timeline. | Medium |
| Integrated contact fields | Inputs support Angular Signal Forms, while this form preserves standard reactive form usage | Native field controls with Angular validators and library reason selector, action and feedback components. | Low |
| Publication and image compositions | Code, table and feedback primitives exist. The public package does not provide an article shell or figure viewer. | Typed article sections and direct image links with captions. Evaluate a reusable figure primitive if more consumers emerge. | Low |

These gaps do not prevent the current application from rendering or delivering its supported interactions.
