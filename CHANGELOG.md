# Changelog

All notable changes to this project are documented in this file.

## Release notes

## [1.0.0] - 2026-11-23

First recorded release of the live Digital Tap citizen campaign site.

### Campaign site and interactive prototype
- Launched the Digital Tap landing page explaining the touchless DLR tap-in / tap-out concept, common pain points with physical validators, and an animated hero demonstration.
- Added an interactive click-through prototype (`/prototype`) demonstrating touchless DLR journeys and pink-reader interchanges across all 45 DLR stations.
- Added an About page sharing the Royal Victoria station story behind the campaign, frequently asked questions, and clear prototype disclaimers.

### Public voting, comments, and contact
- Added a voting and comment page (`/vote`) so commuters can show their support and share their experiences.
- Added a contact form (`/contact`) alongside updated privacy and terms pages.

### Live TfL figures and passenger voices
- Added live incomplete-journey statistics sourced from TfL Freedom of Information disclosures (including both the annual totals and the contactless phone/card split), refreshed automatically each week.
- Added real passenger accounts highlighting everyday tap-in and tap-out frustrations on the DLR.

### Reliability and security
- Published at digitaltap.antoniosmith.xyz with social sharing previews and consistent British English copy throughout.
- Ongoing security hardening and dependency updates.

## Commit log

## [Unreleased]

### Bug Fixes

- **security**: Bump next to 16.4.6 (#180)
- **security**: Pin undici to 7.30.1 (#157)
- **security**: Pin sharp to 0.35.5 and source-map-js to 1.2.2 (#141)
- **security**: Bump brace-expansion to 1.1.21 and 5.0.12 (#131)
- Correct DLR station count to 45 on about page
- Unescape &amp; last in RSS title decode (CodeQL #83)
- Serve generated images as image/png via _headers
- **security**: Remediate audit findings at the backend trust boundary
- **security**: Override baseline-browser-mapping and @babel/core to patched versions
- Restore Tailwind v4 utility output and clean up lint config
- **security**: Sign admin session cookies and add security headers
- **security**: Bump browserslist to 4.28.9 for Dependabot highs (#100)
- **security**: Patch high-severity Next.js and transitive npm CVEs (#83)
- **security**: Correct pnpm-workspace.yaml override syntax for postcss
- Correct pnpm typo in corepack workflow
- Use corepack instead of pnpm/action-setup for v11 compatibility
- Remove --frozen-lockfile for pnpm v11 compatibility
- Migrate CI from npm/bun to pnpm
- Correct pnpm-workspace.yaml format for v11
- CI lint failure, insecure randomness, unused import, 18 security vulnerabilities
- Regenerate bun.lock and remove stale package-lock.json
- Use placeholder Convex URL during build to avoid SSR errors
- Lazy-load Convex client to avoid build-time env errors
- Remove unused imports and variables to resolve security alerts
- Improve vote submission reliability and error handling
- Remove duplicate footer from contact page
- Correct variable name reference in dlr-digital-tap component
- Resolve CodeQL alerts and enhance supporting pages
- Correct American spellings to British English
- Add missing CardHeader and CardTitle imports to landing page
- Enable navigation from about and vote pages

### CI/CD

- Bump google/osv-scanner-action from 2.8.0 to 2.8.1 (#209)
- Bump google/osv-scanner-action from 2.7.1 to 2.8.0 (#199)
- Bump google/osv-scanner-action from 2.7.0 to 2.7.1 (#171)
- Bump google/osv-scanner-action from 2.6.0 to 2.7.0 (#142)
- Bump google/osv-scanner-action from 2.5.1 to 2.6.0 (#110)
- Bump actions/checkout from 6 to 7
- Bump actions/setup-node from 4 to 7
- Bump google/osv-scanner-action from 2.5.0 to 2.5.1 (#85)
- Bump google/osv-scanner-action from 2.3.8 to 2.5.0 (#82)
- Upgrade actions/setup-node v4 -> v6
- **codeql**: Remove duplicate typescript language entry
- Bump pnpm/action-setup from 4 to 6 (#51)
- Bump actions/checkout from 4 to 6 (#45)
- Re-enable CodeQL workflow trigger
- Pin Bun to v1.3.5 to fix lockfile mismatch with --frozen-lockfile
- Make SARIF upload non-blocking when Code Scanning is disabled
- Add OSV Scanner workflow for dependency vulnerability scanning
- Add automatic changelog workflow
- Add automatic changelog workflow
- Add automatic changelog workflow
- Bump actions/checkout from 4 to 6
- Bump actions/checkout from 4 to 5 (#1)
- Remove dependency-review workflow (requires GitHub Advanced Security)
- Fix pnpm version conflict in GitHub Actions
- Fix GitHub Actions to use pnpm instead of npm
- Add comprehensive GitHub Actions and Dependabot setup

### Changes

- **deps**: Bump @radix-ui/react-label from 2.1.20 to 2.1.21 (#204)
- **deps**: Bump next from 16.5.1 to 16.5.3 (#203)
- **deps**: Bump @radix-ui/react-toast from 1.3.1 to 1.3.6 (#201)
- **deps**: Bump @radix-ui/react-slot from 1.5.3 to 1.5.4 (#200)
- **deps-dev**: Bump eslint-config-next from 16.5.0 to 16.5.3 (#205)
- **deps**: Bump convex from 1.51.2 to 1.52.0 (#207)
- **deps-dev**: Bump @types/react from 19.3.3 to 19.3.4 (#208)
- **deps**: Bump @radix-ui/react-tabs from 1.2.1 to 1.2.4 (#192)
- **deps**: Bump next from 16.4.6 to 16.5.1 (#193)
- **deps**: Bump convex from 1.51.1 to 1.51.2 (#191)
- **deps**: Bump @radix-ui/react-label from 2.1.17 to 2.1.20 (#194)
- **deps-dev**: Bump wrangler from 4.171.0 to 4.173.1 (#190)
- **deps**: Bump lucide-react from 1.88.0 to 1.90.0 (#195)
- **deps**: Bump @radix-ui/react-slot from 1.5.0 to 1.5.3 (#196)
- **deps-dev**: Bump playwright from 1.65.2 to 1.66.0 (#197)
- **deps**: Bump @radix-ui/react-select from 2.4.1 to 2.4.4 (#198)
- **deps**: Bump lucide-react from 1.72.0 to 1.87.0 (#182)
- **deps-dev**: Bump wrangler from 4.161.0 to 4.171.0 (#183)
- **deps-dev**: Bump @types/react from 19.3.0 to 19.3.3 (#184)
- **deps-dev**: Bump eslint-config-next from 16.4.6 to 16.5.0 (#188)
- **deps-dev**: Bump tailwindcss from 4.3.4 to 4.3.5 (#177)
- **deps**: Bump tailwind-merge from 3.7.0 to 3.7.3 (#185)
- **deps**: Bump convex from 1.47.0 to 1.51.1 (#186)
- **deps-dev**: Bump playwright from 1.64.1 to 1.65.2 (#187)
- **deps-dev**: Bump @types/node from 26.6.5 to 26.6.11 (#189)
- **deps-dev**: Bump wrangler from 4.158.0 to 4.161.0 (#178)
- **deps**: Bump lucide-react from 1.69.0 to 1.72.0 (#175)
- **deps-dev**: Bump @tailwindcss/postcss from 4.3.4 to 4.3.5 (#174)
- **deps-dev**: Bump eslint-config-next from 16.4.5 to 16.4.6 (#172)
- **deps-dev**: Bump @tailwindcss/postcss from 4.3.3 to 4.3.4 (#164)
- **deps-dev**: Bump wrangler from 4.156.0 to 4.158.0 (#166)
- **deps**: Bump lucide-react from 1.64.0 to 1.69.0 (#167)
- **deps-dev**: Bump tailwindcss from 4.3.3 to 4.3.4 (#168)
- **deps-dev**: Bump eslint-config-next from 16.4.3 to 16.4.5 (#170)
- **deps**: Bump lucide-react from 1.61.0 to 1.64.0 (#158)
- **deps-dev**: Bump eslint-config-next from 16.4.2 to 16.4.3 (#160)
- **deps-dev**: Bump wrangler from 4.152.0 to 4.156.0 (#162)
- **deps-dev**: Bump wrangler from 4.151.0 to 4.152.0 (#156)
- **deps**: Bump react-dom from 19.3.0 to 19.3.1 (#154)
- **deps**: Bump lucide-react from 1.54.0 to 1.61.0 (#153)
- **deps**: Bump react from 19.3.0 to 19.3.1 (#147)
- **deps**: Bump @radix-ui/react-toast from 1.2.24 to 1.3.1 (#150)
- **deps-dev**: Bump @types/node from 26.6.4 to 26.6.5 (#149)
- **deps-dev**: Bump playwright from 1.64.0 to 1.64.1 (#146)
- **deps**: Bump @radix-ui/react-tabs from 1.1.21 to 1.2.1 (#151)
- **deps**: Bump convex from 1.46.0 to 1.47.0 (#148)
- **deps-dev**: Bump eslint-config-next from 16.4.1 to 16.4.2 (#145)
- **deps**: Bump next from 16.4.1 to 16.4.2 (#144)
- **deps**: Bump @radix-ui/react-label from 2.1.16 to 2.1.17 (#143)
- **deps**: Bump @radix-ui/react-select from 2.3.7 to 2.4.1 (#136)
- **deps**: Bump next from 16.3.8 to 16.4.1 (#135)
- **deps-dev**: Bump wrangler from 4.147.0 to 4.151.0 (#137)
- **deps-dev**: Bump eslint-config-next from 16.3.8 to 16.4.1 (#140)
- **deps**: Bump @radix-ui/react-slot from 1.3.3 to 1.5.0 (#139)
- **deps**: Bump @radix-ui/react-toast from 1.2.23 to 1.2.24 (#138)
- **deps-dev**: Bump playwright from 1.63.0 to 1.64.0 (#134)
- **deps**: Bump lucide-react from 1.49.0 to 1.54.0 (#133)
- **deps**: Bump @radix-ui/react-label from 2.1.15 to 2.1.16 (#132)
- **deps**: Bump next from 16.3.6 to 16.3.8 (#129)
- **deps-dev**: Bump wrangler from 4.140.0 to 4.147.0 (#128)
- **deps-dev**: Bump eslint-config-next from 16.3.6 to 16.3.8 (#126)
- **deps**: Bump lucide-react from 1.48.0 to 1.49.0 (#130)
- **deps-dev**: Bump @types/node from 26.6.2 to 26.6.4 (#127)
- **deps**: Bump next from 16.3.5 to 16.3.6 (#125)
- **deps**: Bump convex from 1.45.0 to 1.46.0 (#123)
- **deps-dev**: Bump wrangler from 4.134.0 to 4.140.0 (#124)
- **deps-dev**: Bump eslint-config-next from 16.3.3 to 16.3.6 (#122)
- **deps**: Bump lucide-react from 1.47.0 to 1.48.0 (#121)
- **deps-dev**: Bump @eslint/eslintrc from 3.3.5 to 3.3.7 (#120)
- **deps-dev**: Bump @types/node from 26.5.1 to 26.6.2 (#114)
- **deps**: Bump @radix-ui/react-tabs from 1.1.13 to 1.1.21 (#115)
- **deps**: Bump lucide-react from 1.45.0 to 1.47.0 (#118)
- **deps**: Bump react-dom and @types/react-dom (#119)
- **deps**: Bump @radix-ui/react-label from 2.1.8 to 2.1.15 (#117)
- **deps**: Bump tailwind-merge from 3.6.0 to 3.7.0 (#116)
- **deps**: Bump next from 16.3.3 to 16.3.5 (#113)
- **deps-dev**: Bump wrangler from 4.131.0 to 4.134.0 (#112)
- **deps**: Bump @radix-ui/react-toast from 1.2.15 to 1.2.23 (#111)
- **deps-dev**: Bump @types/node from 25.9.1 to 26.5.1 (#106)
- **deps**: Bump react and @types/react (#104)
- **deps**: Bump lucide-react from 1.41.0 to 1.44.0 (#109)
- **deps**: Bump @radix-ui/react-scroll-area from 1.2.10 to 1.2.18 (#108)
- **deps**: Bump @radix-ui/react-hover-card from 1.1.15 to 1.1.23 (#107)
- **deps**: Bump @radix-ui/react-separator from 1.1.8 to 1.1.15 (#105)
- **deps**: Bump @radix-ui/react-slot from 1.2.4 to 1.3.3 (#103)
- **deps**: Bump @radix-ui/react-context-menu from 2.2.16 to 2.3.7 (#102)
- **deps**: Bump @radix-ui/react-alert-dialog from 1.1.15 to 1.1.23 (#101)
- Merge pull request #80 from antonio59/dependabot/github_actions/actions/checkout-7

ci: bump actions/checkout from 6 to 7
- Merge pull request #81 from antonio59/dependabot/github_actions/actions/setup-node-7

ci: bump actions/setup-node from 4 to 7
- **deps**: Bump react and @types/react (#96)
- **deps**: Bump lucide-react from 1.17.0 to 1.41.0 (#97)
- **deps**: Bump sonner from 2.0.7 to 2.0.8 (#99)
- **deps**: Bump @radix-ui/react-aspect-ratio from 1.1.8 to 1.1.15 (#98)
- **deps-dev**: Bump @tailwindcss/postcss from 4.3.0 to 4.3.3 (#95)
- **deps**: Bump @radix-ui/react-switch from 1.2.6 to 1.3.7 (#94)
- **deps**: Bump @radix-ui/react-dropdown-menu from 2.1.16 to 2.1.24 (#93)
- **deps**: Bump input-otp from 1.4.2 to 1.5.0 (#92)
- **deps**: Bump @radix-ui/react-select from 2.2.6 to 2.3.7 (#84)
- **deps**: Bump @radix-ui/react-slider from 1.3.6 to 1.4.7 (#86)
- **deps**: Bump @radix-ui/react-popover from 1.1.15 to 1.1.23 (#88)
- **deps**: Bump convex from 1.39.1 to 1.45.0 (#87)
- **deps**: Bump resend from 6.12.4 to 6.24.0 (#89)
- **deps-dev**: Bump tailwindcss from 4.3.0 to 4.3.3 (#90)
- **deps**: Bump @radix-ui/react-collapsible from 1.1.12 to 1.1.20 (#91)
- **deps**: Bump react-resizable-panels from 4.11.0 to 4.12.3 (#72)
- **deps**: Bump resend from 6.12.3 to 6.12.4 (#79)
- **deps**: Bump react-hook-form from 7.75.0 to 7.77.0 (#78)
- **deps**: Bump lucide-react from 1.14.0 to 1.17.0 (#75)
- **deps-dev**: Bump @types/node from 25.7.0 to 25.9.1 (#74)
- **deps**: Bump react-day-picker from 10.0.0 to 10.0.1 (#69)
- **deps**: Bump convex from 1.38.0 to 1.39.1 (#66)
- Merge origin/main and fix package manager + build issues
- Migrate to pnpm
- Migrate tailwindcss 3→4, eslint 8→9, typescript 5→6, next 15→16
- Merge pull request #38 from antonio59/dependabot/npm_and_yarn/radix-ui/react-collapsible-1.1.12

deps(deps): bump @radix-ui/react-collapsible from 1.1.2 to 1.1.12
- **deps**: Bump @radix-ui/react-collapsible from 1.1.2 to 1.1.12
- Merge pull request #36 from antonio59/dependabot/npm_and_yarn/radix-ui/react-toggle-group-1.1.11

deps(deps): bump @radix-ui/react-toggle-group from 1.1.1 to 1.1.11
- **deps**: Bump @radix-ui/react-toggle-group from 1.1.1 to 1.1.11
- Merge pull request #35 from antonio59/dependabot/npm_and_yarn/radix-ui/react-menubar-1.1.16

deps(deps): bump @radix-ui/react-menubar from 1.1.4 to 1.1.16
- **deps**: Bump @radix-ui/react-menubar from 1.1.4 to 1.1.16
- Merge pull request #31 from antonio59/dependabot/npm_and_yarn/cmdk-1.1.1

deps(deps): bump cmdk from 1.0.4 to 1.1.1
- **deps**: Bump cmdk from 1.0.4 to 1.1.1
- Add convex and remove supabase dependency
- Merge pull request #34 from antonio59/dependabot/npm_and_yarn/radix-ui/react-dropdown-menu-2.1.16

deps(deps): bump @radix-ui/react-dropdown-menu from 2.1.4 to 2.1.16
- **deps**: Bump @radix-ui/react-dropdown-menu from 2.1.4 to 2.1.16
- Merge pull request #33 from antonio59/dependabot/npm_and_yarn/lucide-react-0.554.0

deps(deps): bump lucide-react from 0.454.0 to 0.554.0
- **deps**: Bump lucide-react from 0.454.0 to 0.554.0
- Merge pull request #32 from antonio59/dependabot/npm_and_yarn/radix-ui/react-tabs-1.1.13

deps(deps): bump @radix-ui/react-tabs from 1.1.2 to 1.1.13
- **deps**: Bump @radix-ui/react-tabs from 1.1.2 to 1.1.13
- Merge pull request #30 from antonio59/dependabot/npm_and_yarn/radix-ui/react-separator-1.1.8

deps(deps): bump @radix-ui/react-separator from 1.1.1 to 1.1.8
- **deps**: Bump @radix-ui/react-separator from 1.1.1 to 1.1.8
- Merge pull request #29 from antonio59/dependabot/npm_and_yarn/react-hook-form-7.66.1

deps(deps): bump react-hook-form from 7.58.1 to 7.66.1
- **deps**: Bump react-hook-form from 7.58.1 to 7.66.1
- Merge pull request #27 from antonio59/dependabot/npm_and_yarn/radix-ui/react-avatar-1.1.11

deps(deps): bump @radix-ui/react-avatar from 1.1.2 to 1.1.11
- **deps**: Bump @radix-ui/react-avatar from 1.1.2 to 1.1.11
- Merge pull request #26 from antonio59/dependabot/npm_and_yarn/eslint-config-next-15.5.6

deps(deps-dev): bump eslint-config-next from 14.2.33 to 15.5.6
- **deps-dev**: Bump eslint-config-next from 14.2.33 to 15.5.6
- Merge pull request #25 from antonio59/dependabot/npm_and_yarn/radix-ui/react-progress-1.1.8

deps(deps): bump @radix-ui/react-progress from 1.1.1 to 1.1.8
- **deps**: Bump @radix-ui/react-progress from 1.1.1 to 1.1.8
- Merge pull request #24 from antonio59/dependabot/github_actions/actions/checkout-6

ci: bump actions/checkout from 4 to 6
- Batch update all dependencies from Dependabot PRs
- Update Next.js to 14.2.33 and fix ESLint configuration
- Initial commit

### Chores

- Install typesafe-ai agent skill
- Move site to digitaltap.antoniosmith.xyz, rename to digital-tap
- Adopt cloudflare/security-audit skill
- **deps**: Regenerate lockfile after rebase
- Set NEXT_PUBLIC_CONVEX_URL as a Pages env var
- **deps**: Remove unused dependencies
- **deps**: Update eslint-config-next 16.2.6, react-day-picker 10.0.0, osv-scanner 2.3.8
- Remove keep-supabase-alive workflow (no longer using supabase)
- Migrate to pnpm v11
- Upgrade all dependencies to latest versions
- Add git-cliff config for changelog generation
- Add git-cliff config for changelog generation
- Add git-cliff config for changelog generation
- Update Netlify config to use bun
- Migrate from pnpm to bun package manager
- Update dependencies and fix security issues
- Add Terms and Privacy links in footer
- Remove plugin entry; rely on Netlify UI plugin
- Add @netlify/next plugin

### Documentation

- Weekly tweet brief [skip ci]
- Update changelog [skip ci]
- Update changelog [skip ci]
- Update changelog [skip ci]
- Update changelog [skip ci]
- Update changelog [skip ci]
- Update changelog [skip ci]
- Update changelog [skip ci]
- Weekly tweet brief [skip ci]
- Update changelog [skip ci]
- Update changelog [skip ci]
- Update changelog [skip ci]
- Update changelog [skip ci]
- Update changelog [skip ci]
- Update changelog [skip ci]
- Update changelog [skip ci]
- Update changelog [skip ci]
- Update changelog [skip ci]
- Weekly tweet brief [skip ci]
- Update changelog [skip ci]
- Update changelog [skip ci]
- Update changelog [skip ci]
- Update changelog [skip ci]
- Update changelog [skip ci]
- Update changelog [skip ci]
- Update changelog [skip ci]
- Update changelog [skip ci]
- Weekly tweet brief [skip ci]
- Update changelog [skip ci]
- **release**: Versioning from package.json, release notes and version in the app (#179)
- Weekly tweet brief [skip ci]
- Weekly tweet brief [skip ci]
- Update changelog [skip ci]
- Update changelog [skip ci]
- Update changelog [skip ci]
- Update changelog [skip ci]
- Weekly tweet brief [skip ci]
- Update changelog [skip ci]
- Update changelog [skip ci]
- Update changelog [skip ci]
- Weekly tweet brief [skip ci]
- Update changelog [skip ci]
- Update changelog [skip ci]
- Update changelog [skip ci]
- Update changelog [skip ci]
- Weekly tweet brief [skip ci]
- Update changelog [skip ci]
- Update changelog [skip ci]
- Weekly tweet brief [skip ci]
- Update changelog [skip ci]
- Update changelog [skip ci]
- Update changelog [skip ci]
- Update changelog [skip ci]
- Update changelog [skip ci]
- Update changelog [skip ci]
- Update changelog [skip ci]
- Update changelog [skip ci]
- Update changelog [skip ci]
- Update changelog [skip ci]
- Update changelog [skip ci]
- Update changelog [skip ci]
- Update changelog [skip ci]
- Update changelog [skip ci]
- Update changelog [skip ci]
- Update changelog [skip ci]
- Update changelog [skip ci]
- Update changelog [skip ci]
- Weekly tweet brief [skip ci]
- Update changelog [skip ci]
- Weekly tweet brief [skip ci]
- Update changelog [skip ci]
- Update changelog [skip ci]
- Update changelog [skip ci]
- Update changelog [skip ci]
- Weekly tweet brief [skip ci]
- Update changelog [skip ci]
- Update changelog [skip ci]
- Update changelog [skip ci]
- Update changelog [skip ci]
- Update changelog [skip ci]
- Add evidence data pack, release notes, readme updates
- Weekly tweet brief [skip ci]
- Update changelog [skip ci]
- Update changelog [skip ci]
- Update changelog [skip ci]
- Update changelog [skip ci]
- Update changelog [skip ci]
- Update changelog [skip ci]
- Update changelog [skip ci]
- Update changelog [skip ci]
- Update changelog [skip ci]
- Update changelog [skip ci]
- Update changelog [skip ci]
- Update changelog [skip ci]
- Update changelog [skip ci]
- Update changelog [skip ci]
- Update changelog [skip ci]
- Update changelog [skip ci]
- Update changelog [skip ci]
- Update changelog [skip ci]
- Update changelog [skip ci]
- Update changelog [skip ci]
- Update changelog [skip ci]
- Update changelog [skip ci]
- Update changelog
- Update changelog [skip ci]
- Update changelog [skip ci]
- Update changelog [skip ci]
- Update changelog [skip ci]
- Update changelog [skip ci]
- Update changelog [skip ci]
- Update changelog [skip ci]
- Update changelog [skip ci]
- Update changelog [skip ci]
- Update changelog [skip ci]
- Update changelog [skip ci]
- Update changelog [skip ci]
- Update changelog [skip ci]
- Update changelog [skip ci]
- Update changelog [skip ci]
- Update changelog [skip ci]
- Update changelog [skip ci]
- Update changelog [skip ci]
- Update changelog [skip ci]
- Update changelog [skip ci]
- Update changelog [skip ci]
- Update changelog [skip ci]
- Update changelog [skip ci]
- Update changelog [skip ci]
- Update changelog [skip ci]
- Update changelog [skip ci]
- Update changelog [skip ci]
- Update changelog [skip ci]
- Update changelog [skip ci]
- Update changelog [skip ci]
- Update changelog [skip ci]
- Update changelog [skip ci]
- Update changelog [skip ci]
- Update changelog [skip ci]
- Update changelog [skip ci]
- Update changelog [skip ci]
- Update npm/bun references to pnpm
- Update changelog [skip ci]
- Update changelog [skip ci]
- Update changelog [skip ci]
- Update changelog [skip ci]
- Update changelog [skip ci]
- Update changelog [skip ci]
- Update changelog [skip ci]
- Update changelog [skip ci]
- Update changelog [skip ci]
- Update changelog [skip ci]
- Update changelog [skip ci]
- Update changelog [skip ci]
- Update changelog [skip ci]
- Update changelog [skip ci]
- Update 'Who I Am' section with full name and details
- Update campaign roadmap to reflect ongoing strategy
- Add comprehensive improvement session summary
- Add GitHub CLI authentication guide and open PRs summary

### Features

- Cite FOI-4349-2324 contactless figures alongside annual stats
- Brand asset renderer for social profiles
- Proper logo lockup in nav
- Animated hero simulation + video capture script
- Weekly tweet-brief workflow for campaign engagement
- Real OG/twitter share images and contactless favicon
- Configurable contact-form sender via CONTACT_FROM_EMAIL
- Weekly FOI stats cron + updated privacy/terms for GDPR
- Replace Twitter feed with real passenger complaints, drop Umami
- **security**: Add security.txt and drop n8n Bearer access
- Migrate hosting to Cloudflare Workers via OpenNext
- Proxy umami script to bypass ad blockers
- Add umami analytics script
- Add social media feed and fix metadata
- Add supabase keep-alive script and enhance SEO
- Add /prototype route and update navigation
- Add /contact route page
- Update campaign story and remove all hardcoded goals/timelines
- Add admin dashboard and n8n automation for ongoing campaign
- Update About page with Royal Victoria story and fix British English
- Redesign contact page and hero section with brand consistency
- Add site header component and fix terms page
- Comprehensive About page redesign with campaign story and FAQ
- Comprehensive campaign redesign - clarify prototype status and improve messaging
- Add /about, /vote, /terms, /privacy routes

### Refactoring

- Host on Cloudflare Pages with static export + Pages Functions
- Migrate from Supabase to Convex
- Rebrand to Digital Tap and remove n8n workflow
- Standardize navigation and fix routing architecture
- Global footer, branded legal pages, real Next.js links

### Security

- Fix insecure randomness and unused variable

### Styling

- Reduce em-dashes, enforce British English
- Update hero colours to DLR-inspired cyan/teal branding


