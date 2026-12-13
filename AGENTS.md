<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Mailslip (webmail client): agent rules

Mailslip, a Linqr sub-product: a provider-agnostic webmail client at mailslip.uselinqr.io. Next.js App Router with route handlers, Prisma on Postgres, Auth.js and optional Zitadel. Users bring their own IMAP, POP3, JMAP and SMTP credentials.

These rules apply to Claude Code, Cursor and any other coding agent working here. The full Linqr rule set lives in the workspace repo `Linqr-HQ/Linqr`: `.cursor/rules/` (rules), `.knowledge-base/` (implementation reality) and `docs/` (product specs, source of truth). On a local checkout it is this repo's parent folder (`../.cursor/rules/`). In a cloud session it is a sibling clone (`../Linqr/.cursor/rules/`). Claude Code does not load `.cursor/rules/` by itself, so open the rule named below before working in the area it covers.

## Always

1. Don't assume. Ask when architecture, intent or scope is unclear and the answer would change the approach.
2. Surgical changes. Touch only what the task needs. Flag unrelated issues instead of fixing them. Clean up only the orphans your own change created.
3. Turn the task into a goal you can check: a test that passes, a build that succeeds, a behaviour you saw. "Looks done" is not done.
4. No new dependencies without Claret's approval.
5. No secrets. Don't read or commit `.env` files; `.env.example` lists the keys. Runtime secrets live in Infisical or Railway.
6. Handle errors explicitly. No empty catch blocks.
7. Third-party vendors sit behind a domain interface; vendor types and names never leak into domain code or UI (`external-providers.mdc`).

## High-risk: plan first, wait for go-ahead

Auth, billing and payments, KYC, webhooks, telephony, database migrations, wallet or money movement, native call modules. Put "High-risk" at the top of the plan, state backward compatibility, and wait for Claret's explicit go-ahead before writing code. Migrations are additive only; never edit one that has been applied. Webhooks verify signatures and dedupe through `processed_events`. Details: `high-risk.mdc`.

## Commits: no AI traces

- Conventional Commits: `type(scope): subject`, imperative, lowercase after the colon, header up to 100 characters.
- No AI attribution anywhere: no `Co-authored-by`, "Generated with", "Made with Cursor", session links or agent footers in commits, PR titles or bodies, code or comments. Commits are authored as Claret Nnamocha, not as an agent.
- Before every push, run `git log origin/main..HEAD --format='%an <%ae>%n%B'` and remove anything that names an agent.
- Never force-push `main`. Never commit `.env`.

## Before you commit

Run this repo's checks (below) and don't commit while one fails. If a contract, UX decision or integration changes, update `.knowledge-base/` in the Linqr repo in the same batch (`pre-commit-verify.mdc`).

## Copy

User-facing text is short, direct and in sentence case. No em dashes, no buzzwords (seamless, leverage, robust, unlock, elevate, empower), no filler openers, no exclamation marks in B2B or admin screens. English plus Nigerian Pidgin (`pcm`) where the product supports both. Details: `copy-voice.mdc`, brand guide `docs/02-brand-identity.md` §8.

## Deploys

A person ships. Agents don't run deploy, publish, release or production-migration commands. `.claude/hooks/guard.mjs` blocks them, along with reading `.env` files and editing existing tests.

## When you say done

For any production change, close with:

1. Every file you changed or relied on, marked READ IN FULL, SKIMMED or NOT OPENED.
2. Assumptions you made and did not check.
3. The checks you ran and their results, and any errors found, with file and line.

## This repo

- Mail credentials are encrypted at rest. Never log them, return them to the client or store them in plain text.
- No demo or mock mail mode. Connecting an identity always tests real servers.
- Infrastructure outside the app is Docker only.
- Prisma schema changes are high-risk: plan first, keep them additive, use `npm run db:migrate`.
- Commit only when asked (`.cursor/rules/git-and-commits.mdc`).

## Checks

`npm run lint`, `npm run build`.

# Mailslip (webmail client): agent rules

Mailslip, a Linqr sub-product: a provider-agnostic webmail client at mailslip.uselinqr.io. Next.js App Router with route handlers, Prisma on Postgres, Auth.js and optional Zitadel. Users bring their own IMAP, POP3, JMAP and SMTP credentials.

These rules apply to Claude Code, Cursor and any other coding agent working here. The full Linqr rule set lives in the workspace repo `Linqr-HQ/Linqr`: `.cursor/rules/` (rules), `.knowledge-base/` (implementation reality) and `docs/` (product specs, source of truth). On a local checkout it is this repo's parent folder (`../.cursor/rules/`). In a cloud session it is a sibling clone (`../Linqr/.cursor/rules/`). Claude Code does not load `.cursor/rules/` by itself, so open the rule named below before working in the area it covers.

## Always

1. Don't assume. Ask when architecture, intent or scope is unclear and the answer would change the approach.
2. Surgical changes. Touch only what the task needs. Flag unrelated issues instead of fixing them. Clean up only the orphans your own change created.
3. Turn the task into a goal you can check: a test that passes, a build that succeeds, a behaviour you saw. "Looks done" is not done.
4. No new dependencies without Claret's approval.
5. No secrets. Don't read or commit `.env` files; `.env.example` lists the keys. Runtime secrets live in Infisical or Railway.
6. Handle errors explicitly. No empty catch blocks.
7. Third-party vendors sit behind a domain interface; vendor types and names never leak into domain code or UI (`external-providers.mdc`).

## High-risk: plan first, wait for go-ahead

Auth, billing and payments, KYC, webhooks, telephony, database migrations, wallet or money movement, native call modules. Put "High-risk" at the top of the plan, state backward compatibility, and wait for Claret's explicit go-ahead before writing code. Migrations are additive only; never edit one that has been applied. Webhooks verify signatures and dedupe through `processed_events`. Details: `high-risk.mdc`.

## Commits: no AI traces

- Conventional Commits: `type(scope): subject`, imperative, lowercase after the colon, header up to 100 characters.
- No AI attribution anywhere: no `Co-authored-by`, "Generated with", "Made with Cursor", session links or agent footers in commits, PR titles or bodies, code or comments. Commits are authored as Claret Nnamocha, not as an agent.
- Before every push, run `git log origin/main..HEAD --format='%an <%ae>%n%B'` and remove anything that names an agent.
- Never force-push `main`. Never commit `.env`.

## Before you commit

Run this repo's checks (below) and don't commit while one fails. If a contract, UX decision or integration changes, update `.knowledge-base/` in the Linqr repo in the same batch (`pre-commit-verify.mdc`).

## Copy

User-facing text is short, direct and in sentence case. No em dashes, no buzzwords (seamless, leverage, robust, unlock, elevate, empower), no filler openers, no exclamation marks in B2B or admin screens. English plus Nigerian Pidgin (`pcm`) where the product supports both. Details: `copy-voice.mdc`, brand guide `docs/02-brand-identity.md` §8.

## Deploys

A person ships. Agents don't run deploy, publish, release or production-migration commands. `.claude/hooks/guard.mjs` blocks them, along with reading `.env` files and editing existing tests.

## When you say done

For any production change, close with:

1. Every file you changed or relied on, marked READ IN FULL, SKIMMED or NOT OPENED.
2. Assumptions you made and did not check.
3. The checks you ran and their results, and any errors found, with file and line.

## This repo

- Mail credentials are encrypted at rest. Never log them, return them to the client or store them in plain text.
- No demo or mock mail mode. Connecting an identity always tests real servers.
- Infrastructure outside the app is Docker only.
- Prisma schema changes are high-risk: plan first, keep them additive, use `npm run db:migrate`.
- Commit only when asked (`.cursor/rules/git-and-commits.mdc`).

## Checks

`npm run lint`, `npm run build`.

# Mailslip (webmail client): agent rules

Mailslip, a Linqr sub-product: a provider-agnostic webmail client at mailslip.uselinqr.io. Next.js App Router with route handlers, Prisma on Postgres, Auth.js and optional Zitadel. Users bring their own IMAP, POP3, JMAP and SMTP credentials.

These rules apply to Claude Code, Cursor and any other coding agent working here. The full Linqr rule set lives in the workspace repo `Linqr-HQ/Linqr`: `.cursor/rules/` (rules), `.knowledge-base/` (implementation reality) and `docs/` (product specs, source of truth). On a local checkout it is this repo's parent folder (`../.cursor/rules/`). In a cloud session it is a sibling clone (`../Linqr/.cursor/rules/`). Claude Code does not load `.cursor/rules/` by itself, so open the rule named below before working in the area it covers.

## Always

1. Don't assume. Ask when architecture, intent or scope is unclear and the answer would change the approach.
2. Surgical changes. Touch only what the task needs. Flag unrelated issues instead of fixing them. Clean up only the orphans your own change created.
3. Turn the task into a goal you can check: a test that passes, a build that succeeds, a behaviour you saw. "Looks done" is not done.
4. No new dependencies without Claret's approval.
5. No secrets. Don't read or commit `.env` files; `.env.example` lists the keys. Runtime secrets live in Infisical or Railway.
6. Handle errors explicitly. No empty catch blocks.
7. Third-party vendors sit behind a domain interface; vendor types and names never leak into domain code or UI (`external-providers.mdc`).

## High-risk: plan first, wait for go-ahead

Auth, billing and payments, KYC, webhooks, telephony, database migrations, wallet or money movement, native call modules. Put "High-risk" at the top of the plan, state backward compatibility, and wait for Claret's explicit go-ahead before writing code. Migrations are additive only; never edit one that has been applied. Webhooks verify signatures and dedupe through `processed_events`. Details: `high-risk.mdc`.

## Commits: no AI traces

- Conventional Commits: `type(scope): subject`, imperative, lowercase after the colon, header up to 100 characters.
- No AI attribution anywhere: no `Co-authored-by`, "Generated with", "Made with Cursor", session links or agent footers in commits, PR titles or bodies, code or comments. Commits are authored as Claret Nnamocha, not as an agent.
- Before every push, run `git log origin/main..HEAD --format='%an <%ae>%n%B'` and remove anything that names an agent.
- Never force-push `main`. Never commit `.env`.

## Before you commit

Run this repo's checks (below) and don't commit while one fails. If a contract, UX decision or integration changes, update `.knowledge-base/` in the Linqr repo in the same batch (`pre-commit-verify.mdc`).

## Copy

User-facing text is short, direct and in sentence case. No em dashes, no buzzwords (seamless, leverage, robust, unlock, elevate, empower), no filler openers, no exclamation marks in B2B or admin screens. English plus Nigerian Pidgin (`pcm`) where the product supports both. Details: `copy-voice.mdc`, brand guide `docs/02-brand-identity.md` §8.

## Deploys

A person ships. Agents don't run deploy, publish, release or production-migration commands. `.claude/hooks/guard.mjs` blocks them, along with reading `.env` files and editing existing tests.

## When you say done

For any production change, close with:

1. Every file you changed or relied on, marked READ IN FULL, SKIMMED or NOT OPENED.
2. Assumptions you made and did not check.
3. The checks you ran and their results, and any errors found, with file and line.

## This repo

- Mail credentials are encrypted at rest. Never log them, return them to the client or store them in plain text.
- No demo or mock mail mode. Connecting an identity always tests real servers.
- Infrastructure outside the app is Docker only.
- Prisma schema changes are high-risk: plan first, keep them additive, use `npm run db:migrate`.
- Commit only when asked (`.cursor/rules/git-and-commits.mdc`).

## Checks

`npm run lint`, `npm run build`.
