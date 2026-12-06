# AGENT.md — Shared AI Coding Instructions

These instructions apply to Claude, Gemini and Codex when working in this repository. Follow repository-specific instructions and the user's latest request where they do not conflict with security, correctness or these project constraints.

## 1. Project context

Build and maintain the bilingual business portfolio website for **Shri Ganesh and Company**.

- Business: manpower and official staffing for manufacturing businesses.
- Focus sectors: glass, uPVC and aluminium doors, paper industries.
- Services: skilled, semi-skilled and unskilled manpower; office/administrative staff.
- Public contact: +91 9354634515, +91 9450011337
- Public email: shriganeshandcompany.337@gmail.com
- Office supplied: Plot No. 12 and 12A, Keshavkunj, Govindpuram, PIN 201013, India.
- Pages: Home, About, Services, Contact, Job Seeker Registration.
- Languages: English and Hindi.

Do not invent company history, client names/logos, testimonials, workforce counts, years of experience, certifications, service regions or performance statistics. Ask for confirmation or leave clearly marked content placeholders.

## 2. Non-negotiable technical rules

- Use Next.js App Router and TypeScript strict mode.
- Use **pnpm** only; preserve and commit `pnpm-lock.yaml`. Do not introduce npm/yarn lockfiles.
- Prefer Server Components. Add `"use client"` only when interaction requires it.
- Keep secrets, database access, email sending and storage operations server-only.
- Validate untrusted input on the server with Zod (client validation is supplementary).
- Keep components small, typed, reusable and accessible.
- Use the existing design tokens and logo assets; do not casually change brand colours or visual identity.
- Keep both English and Hindi content in the translation message files. Do not hardcode user-facing copy in components.
- Preserve responsive behaviour across mobile, tablet and desktop.
- Use semantic HTML and WCAG 2.2 AA-oriented patterns: labels, keyboard access, visible focus, contrast, error announcements and meaningful alt text.
- Respect `prefers-reduced-motion`; animation must not block content or interaction.

## 3. Brand and UI guidance

Primary palette:
- Navy `#0B2D4F`
- Blue `#1E5AA8`
- Amber `#F5A623`
- Light `#F8FAFC`
- White `#FFFFFF`
- Dark text `#17212B`
- Muted text `#64748B`

Use amber for selective emphasis and primary calls to action, not as a large background everywhere. The visual direction is professional, dependable, industrial and clean. Use authentic, licensed industry imagery. Avoid generic AI-looking visuals, excessive gradients, noisy backgrounds, gratuitous animation and fake statistics.

English font: Inter or Manrope. Hindi font: Noto Sans Devanagari. Ensure the chosen font includes the required glyphs and is loaded efficiently.

## 4. Architecture and folder conventions

Keep route components in `app/[locale]/...`; shared visual components in `components/`; business logic in `features/`; and cross-cutting server utilities in `lib/`.

Suggested feature boundaries:
- `features/enquiries`: contact form schema, persistence and notification.
- `features/candidates`: registration schema, candidate persistence and resume metadata.
- `lib/db`: database client and repositories.
- `lib/email`: server-only email templates/provider.
- `lib/storage`: private resume upload/download helpers.
- `lib/validation`: shared schemas and safe parsing.
- `messages/en.json` and `messages/hi.json`: all translated UI copy.

Use one ORM (Prisma or Drizzle), not both. Keep migrations in source control. Avoid circular dependencies and avoid putting business logic inside page components.

## 5. Forms and privacy requirements

There are two separate forms:

### Contact Query Form
Collect only information needed to respond to a business staffing enquiry: name, optional company, email, phone, industry, staffing requirement, optional headcount/contact preference and consent.

### Job Seeker Registration Form
Collect candidate name, phone, optional email, location, preferred industry, role/skill category, experience, optional qualification/work preference, optional resume and explicit consent to be contacted about relevant opportunities.

For both:
- Validate required fields, lengths, formats and allowed enum values on the server.
- Rate-limit and apply bot protection.
- Avoid duplicate submissions where practical.
- Return safe, user-friendly errors; never leak stack traces or internal IDs.
- Do not log personal form payloads.
- Provide accessible pending, error and success states.
- Store consent timestamp and the notice/policy version.
- Define data retention and deletion workflows before production use.

For resumes:
- Accept only explicitly allowed file types (initially PDF) and enforce a small size limit (default max 5 MB unless product owner approves otherwise).
- Verify MIME type and file signature server-side; do not trust filename or browser-provided MIME type.
- Use private object storage and opaque object keys. Never expose public bucket URLs.
- Restrict downloads to authorised staff via short-lived signed URLs or an authenticated admin flow.
- Consider malware scanning before staff download.
- Do not expose candidate records or resume URLs through public endpoints.

## 6. Internationalisation

- Support `en` and `hi` on every public route.
- Preserve the current route when switching language.
- Translate labels, validation errors, button text, metadata, confirmation messages and privacy copy.
- Keep phone numbers, email and official business names consistent across locales.
- Use locale-aware metadata and correct canonical/alternate `hreflang` tags.
- Do not mix Hindi and English accidentally within a translated sentence.

## 7. SEO and performance

Target Lighthouse >90 in Performance, Accessibility, Best Practices and SEO on agreed production routes and device conditions. Never claim this score until it has been measured.

- Use `next/image` or an equivalent optimised image pipeline with dimensions.
- Use responsive AVIF/WebP assets and lazy-load non-critical images.
- Prioritise only the actual above-the-fold hero image.
- Use `next/font` where practical; subset fonts and include Devanagari.
- Avoid unnecessary client bundles, heavy icon packages and duplicate dependencies.
- Avoid autoplay video and unnecessary third-party scripts.
- Prevent layout shift by reserving image/media dimensions.
- Add route metadata, Open Graph, sitemap, robots rules and accurate structured data.
- Do not publish unverified address, map coordinates, reviews or business claims.

Track Core Web Vitals targets: LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1. Test deployed pages, not only localhost.

## 8. Code quality, testing and Sonar

Before marking a task complete, run the relevant checks:
1. `pnpm lint`
2. `pnpm typecheck`
3. `pnpm test`
4. `pnpm build`
5. `pnpm test:e2e` for changed critical user journeys
6. SonarQube/SonarCloud analysis and quality gate in CI

Add or update tests for changed behaviour. Cover form validation, locale switching, navigation, keyboard access and successful/error form flows. Do not weaken tests or Sonar rules just to obtain a green build. Fix root causes and document justified exceptions.

## 9. Security

- Never commit secrets or real `.env` files.
- Validate environment variables at startup.
- Use least-privilege database and storage credentials.
- Protect form endpoints against abuse and oversized payloads.
- Use safe output encoding; avoid unsafe HTML injection.
- Keep dependencies updated and review audit findings.
- Do not expose stack traces, database errors or internal storage keys to clients.
- Do not add analytics or tracking without product-owner approval and an appropriate privacy notice.

## 10. Git and change workflow

- Inspect existing files and conventions before editing.
- Make focused changes; do not rewrite unrelated files.
- Prefer clear, conventional commit messages.
- Do not add a dependency if the platform or existing code can solve the problem cleanly.
- Update README, environment examples, tests and translations when a change requires it.
- Never silently change database schema without a migration.
- Summarise files changed, commands run, test results, known limitations and any manual setup required.

## 11. Definition of done

A feature is complete only when:
- It works in English and Hindi.
- It is responsive and keyboard-accessible.
- Loading, empty, error and success states are handled.
- Server-side validation and security controls are in place where data is submitted.
- Tests and quality checks pass, or failures are explicitly reported.
- SEO/performance impact is considered.
- Documentation and `.env.example` are updated when needed.
