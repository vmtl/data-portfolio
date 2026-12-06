# Portfolio analytics

## Initial scope and budget
Vercel Web Analytics is the selected provider. The Hobby tier includes 50,000 events per month across the team; custom events require a supported paid plan. No subscription upgrade or new database is approved. No synthetic clicks are recorded as pageviews.

## Measurement plan
| Metric | Definition | Status |
| --- | --- | --- |
| Homepage views | Pageview for / | Implemented, activation pending |
| FleetIQ study views | Pageview for /projects/fleetiq | Implemented, activation pending |
| Ghost Warehouse study views | Pageview for /projects/ghost-warehouse | Implemented, activation pending |
| Visitors and referral sources | Vercel aggregate dashboard estimates | Activation pending |
| Application launches | Actual click on a project live link | Deferred: custom event plan |
| GitHub clicks | Actual click on a project source link | Deferred: custom event plan |
| Resume downloads | Actual click on a published resume file | Deferred: approved resume and custom event plan |

Case study view share is a pageview ratio, not a unique visitor funnel or verified employer conversion. Do not infer visitor identity. Review trends by page, device and referral source; acknowledge blocker and opt-out undercounting. No historical metrics exist before activation.

## Implementation
Dependency-free Vercel script integration, explicit Next.js route pageview signals, auto-tracking disabled, production canonical origin allowlist and query/fragment stripping. GPC/DNT signals suppress collection. Privacy notice linked from each content page. No personal data fields or custom events are sent. No lockfile changes.

## Activation / acceptance
1. Open https://vercel.com/vmtl-4353/data-portfolio/analytics, enable Web Analytics for this project. Do not select a paid upgrade.
2. Merge the tested analytics branch and deploy to production after enabling analytics.
3. Confirm /_vercel/insights/script.js returns JavaScript with HTTP 200 on the production origin.
4. In a normal browser with no blockers and GPC/DNT disabled for the test, load the homepage and navigate to both case studies; verify one pageview per navigation in the browser Network tab, with query/fragment redaction. Verify opt-out and preview environments send no events.
5. Confirm real traffic appears in the dashboard. Until then, analytics is not considered operational.

References: https://vercel.com/docs/analytics/quickstart ; https://vercel.com/docs/analytics/limits-and-pricing ; https://vercel.com/docs/analytics/privacy-policy ; https://github.com/vercel/analytics/blob/main/packages/web/src/generic.ts
