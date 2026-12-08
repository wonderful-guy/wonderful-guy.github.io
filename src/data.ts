export const GITHUB_USER = 'wonderful-guy';

export interface Link {
  label: string;
  href: string;
}

export interface Project {
  /** GitHub repository name under GITHUB_USER. */
  repo: string;
  title: string;
  summary: string;
  stack: string[];
  /** Live demo URL, if the project has one. */
  demo?: string;
  group: 'fintech' | 'tools' | 'apps';
  /** True when the repo has docs/screenshot.png to show on the card. */
  shot?: boolean;
  /** Shown first in its group. */
  featured?: boolean;
}

export const profile = {
  name: 'Roman Baranov',
  role: 'Senior full-stack engineer',
  location: 'Los Angeles, CA',
  intro:
    'I build payment systems end to end: the mobile app, the API, the ledger and the Stripe and Plaid plumbing underneath. 13+ years of shipping products in TypeScript, React, React Native, Node.js and Postgres.',
  lookingFor: 'Open to founding engineer roles at fintech and payments startups. Remote or Los Angeles.',
  links: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/deserwantus' },
    { label: 'GitHub', href: `https://github.com/${GITHUB_USER}` },
    { label: 'Tipme', href: 'https://tipme-app.com' },
  ] satisfies Link[],
};

export const tipme = {
  name: 'Tipme',
  href: 'https://tipme-app.com',
  summary:
    'A live tipping and payments platform for service workers. I designed and built it alone: iOS and Android apps, web dashboards, backend and payment infrastructure.',
  highlights: [
    'Stripe Connect Custom accounts for every worker, with KYC through Stripe Identity',
    'Tap to Pay on iPhone and Android through Stripe Terminal',
    'Payouts through Plaid, and a double-entry ledger reconciled against Stripe',
    'Idempotent Stripe and Plaid webhooks, Radar rules and dispute handling',
    'Fraud review that sends only masked data to an LLM',
    'GitHub Actions release gates: Jest suites and a migration review step that flags destructive SQL',
  ],
  stack: ['React Native', 'Expo', 'TypeScript', 'Node.js', 'PostgreSQL', 'Stripe', 'Plaid', 'AWS'],
};

export const skills: { area: string; items: string }[] = [
  { area: 'Payments', items: 'Stripe Connect, Terminal, Identity, Radar; Plaid; ledgers and reconciliation; webhooks and idempotency' },
  { area: 'Front end', items: 'React, Next.js, React Native, Expo, TypeScript' },
  { area: 'Back end', items: 'Node.js, NestJS, Express, PostgreSQL, Prisma' },
  { area: 'Infrastructure', items: 'AWS, GitHub Actions, CI release gates, zero-downtime migrations' },
];

export const projects: Project[] = [
  {
    repo: 'stripe-connect-starter',
    shot: true,
    title: 'Stripe Connect starter',
    summary: 'Clone-and-run marketplace on Stripe Connect: seller onboarding, payments with platform fees and tips, refunds, disputes, payouts, idempotent webhooks and a ledger. Works offline in demo mode.',
    stack: ['TypeScript', 'Express', 'React', 'Stripe', 'SQLite'],
    group: 'fintech',
    featured: true,
  },
  {
    repo: 'pg-ledger',
    title: 'pg-ledger',
    summary: 'Double-entry ledger on Postgres. Balance rules enforced by the database, idempotent postings, reversals and reconciliation against a Stripe export.',
    stack: ['TypeScript', 'PostgreSQL'],
    group: 'fintech',
    featured: true,
  },
  {
    repo: 'webhook-inbox',
    title: 'webhook-inbox',
    summary: 'Idempotent Stripe and Plaid webhook intake: signature checks, dedupe with an atomic lock, safe retries and stale event detection.',
    stack: ['TypeScript', 'Node.js', 'PostgreSQL'],
    group: 'fintech',
    featured: true,
  },
  {
    repo: 'wallet-service',
    shot: true,
    title: 'Wallet service',
    summary: 'Digital wallet backend and UI: top-ups, P2P transfers, card-style holds, withdrawals, limits and idempotency keys, on a Postgres ledger.',
    stack: ['TypeScript', 'PostgreSQL', 'React', 'Docker'],
    group: 'fintech',
  },
  {
    repo: 'payment-risk-engine',
    shot: true,
    title: 'Payment risk engine',
    summary: 'Explainable fraud scoring with velocity, card testing and geo rules, a review queue, an optional LLM second opinion on masked data, and a simulator with precision and recall.',
    stack: ['TypeScript', 'Node.js', 'React', 'SQLite'],
    group: 'fintech',
  },
  {
    repo: 'freelance-tax-planner',
    shot: true,
    title: 'Freelance tax planner',
    summary: 'US quarterly estimated tax calculator for freelancers and tipped workers, with 2025 and 2026 IRS numbers and due-date reminders.',
    stack: ['TypeScript', 'React'],
    demo: `https://${GITHUB_USER}.github.io/freelance-tax-planner/`,
    group: 'fintech',
  },
  {
    repo: 'react-money-ui',
    shot: true,
    title: 'react-money-ui',
    summary: 'Money input with exact parsing and stable caret, tip picker and POS keypad for React.',
    stack: ['TypeScript', 'React'],
    demo: `https://${GITHUB_USER}.github.io/react-money-ui/`,
    group: 'fintech',
  },
  {
    repo: 'options-lab',
    shot: true,
    title: 'Options lab',
    summary: 'Option pricing from scratch: Black-Scholes and Greeks, binomial trees, Monte Carlo with variance reduction, implied volatility and a strategy builder.',
    stack: ['TypeScript', 'React', 'Numerical methods'],
    demo: `https://${GITHUB_USER}.github.io/options-lab/`,
    group: 'fintech',
  },
  {
    repo: 'migration-guard',
    title: 'migration-guard',
    summary: 'CLI and GitHub Action that flags destructive or locking Postgres migrations before they reach production.',
    stack: ['TypeScript', 'PostgreSQL', 'GitHub Actions'],
    group: 'tools',
    featured: true,
  },
  {
    repo: 'wonderful-seo',
    title: 'wonderful-seo',
    summary: 'SEO for React: default config in the root, per-page overrides, every meta, Open Graph, Twitter and JSON-LD tag, and a development audit that logs broken SEO to the console.',
    stack: ['TypeScript', 'React', 'Next.js', 'npm package'],
    group: 'tools',
  },
  {
    repo: 'wonderful-gtm',
    title: 'wonderful-gtm',
    summary: 'Google Tag Manager for React: one provider in the root tracks every form submission on the site, with manual tracking, page views and Consent Mode v2.',
    stack: ['TypeScript', 'React', 'Next.js', 'npm package'],
    group: 'tools',
  },
  {
    repo: 'expo-offline-queue',
    title: 'expo-offline-queue',
    summary: 'Persistent offline job queue for React Native and Expo that keeps one idempotency key per job, so retries never double charge.',
    stack: ['TypeScript', 'React Native', 'Expo'],
    group: 'tools',
  },
  {
    repo: 'node-payments-toolkit',
    title: 'node-payments-toolkit',
    summary: 'Idempotency-Key middleware, exact money math, PII masking, retries with backoff and typed config for Node backends.',
    stack: ['TypeScript', 'Node.js', 'Express'],
    group: 'tools',
  },
  {
    repo: 'pg-toolkit',
    title: 'pg-toolkit',
    summary: 'Transactional outbox, trigger-based audit trail, resumable backfills and fast isolated test databases for Postgres.',
    stack: ['TypeScript', 'PostgreSQL'],
    group: 'tools',
  },
  {
    repo: 'react-hooks-kit',
    title: 'react-hooks-kit',
    summary: 'Headless React hooks: data table, typed forms, OTP input, double-submit safe payments and polling.',
    stack: ['TypeScript', 'React'],
    group: 'tools',
  },
  {
    repo: 'login-guard',
    shot: true,
    title: 'login-guard',
    summary: 'Login security built by hand: scrypt, TOTP 2FA, recovery codes, rate limits, breached-password checks, sessions and an audit log.',
    stack: ['TypeScript', 'Node.js', 'SQLite'],
    group: 'apps',
  },
  {
    repo: 'pulse-analytics',
    shot: true,
    title: 'Pulse analytics',
    summary: 'Self-hosted, cookie-free web analytics with a small tracker, funnels, UTM reports and CSV export.',
    stack: ['TypeScript', 'Node.js', 'React', 'SQLite'],
    group: 'apps',
  },
  {
    repo: 'keyword-lab',
    shot: true,
    title: 'Keyword lab',
    summary: 'Keyword research and content planning: imports Search Console and Keyword Planner data, classifies intent, clusters topics and drafts content briefs.',
    stack: ['TypeScript', 'React', 'SQLite'],
    group: 'apps',
  },
  {
    repo: 'store-locator',
    shot: true,
    title: 'Store locator',
    summary: 'Nearby store search on a hand-written geohash index, with open-now across time zones, a map UI and an embeddable widget.',
    stack: ['TypeScript', 'Leaflet', 'SQLite'],
    group: 'apps',
  },
  {
    repo: 'meshchat',
    shot: true,
    title: 'meshchat',
    summary: 'Serverless, end-to-end encrypted chat over a local mesh network, with multi-hop relay and store-and-forward.',
    stack: ['TypeScript', 'Node.js', 'Cryptography'],
    group: 'apps',
  },
  {
    repo: 'ember-drover',
    shot: true,
    title: 'Ember Drover',
    summary: 'A small browser game about herding drifting embers home before the night runs out. Canvas and TypeScript, no backend.',
    stack: ['TypeScript', 'Canvas', 'Vite'],
    demo: `https://${GITHUB_USER}.github.io/ember-drover/`,
    group: 'apps',
  },
  {
    repo: 'pixel-duel',
    shot: true,
    title: 'Pixel Duel',
    summary: 'An original 16-bit style fighting game for two players on one keyboard or one against the CPU, with specials, combos and finishers. Sprites drawn in code, sound synthesized.',
    stack: ['TypeScript', 'Canvas', 'Web Audio'],
    demo: `https://${GITHUB_USER}.github.io/pixel-duel/`,
    group: 'apps',
  },
];

export const groups: Record<Project['group'], string> = {
  fintech: 'Fintech and payments',
  tools: 'Developer tools',
  apps: 'Other projects',
};
