# Expert Systems Technology information site

Public site for Expert Systems Technology projects, publications, research and company information.

The repository contains an Angular 22 frontend, an ASP.NET Core 10 enquiry API and a Cloudflare Worker that serves static pages and proxies API requests.

## Local development

Use Node 24 and npm, plus the .NET 10 SDK for the backend.

```powershell
npm ci
npm ci --prefix frontend
npm start
npm run build
npm test
```

For a static assets and routing preview, run `npm run preview`. The Worker builds the frontend through `npm run build:cloudflare`. API delivery uses the environment’s existing `API_ORIGIN` binding.

See [Website architecture and content authoring](docs/INFORMATION-SITE.md), [Route migration and validation](docs/XPSYS-EPIC-01.md) and [Public metadata requirements](docs/SEO.md).

To inspect the earlier Version 2 checkpoint in a detached checkout, use `git switch --detach website-v2.0.0`.
