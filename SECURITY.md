# Security policy

## Reporting a vulnerability

Please **do not open a public issue** for a security problem.

Report it privately through GitHub: open the **Security** tab of this repository, choose
**Report a vulnerability**, and describe what you found. Include steps to reproduce it, the affected page
or API route, and what an attacker could do with it.

You will get a reply as soon as the maintainer can read your report. Please give a reasonable amount of
time to fix the problem before you disclose it publicly.

## Scope

The live site at https://jompt.my.id and the code in this repository, in particular:

- sign-in and sessions (`auth.ts`, `app/api/auth/`)
- the Spec generator and token balances (`app/api/prd/`, `lib/prd/`)
- checkout and payment webhooks (`app/api/payments/`, `lib/payments/`)
- the preview sandbox (`app/api/site-preview/`)

Out of scope: findings that need a rooted device or physical access, denial-of-service by sheer volume,
missing best-practice headers without a demonstrated impact, and the third-party sites that the prompts
describe.

## Please do not

- test with real payments or other people's accounts,
- access, change or delete data that is not yours,
- run automated scans that degrade the service for others.

## Secrets

Jompt keeps every key and secret in environment variables, never in the repository. If you find a
credential in the code or history, report it the same way as a vulnerability.
