import { existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { profile, projects, tipme } from '../src/data.js';
import { esc, orderedProjects, projectCard, render404, renderPage, repoUrl } from '../src/render.js';

const html = renderPage();
const text = html.replace(/<[^>]+>/g, ' ');

describe('portfolio page', () => {
  it('names Roman and links LinkedIn, GitHub and Tipme', () => {
    expect(html).toContain('<h1>Roman Baranov</h1>');
    expect(html).toContain('href="https://www.linkedin.com/in/deserwantus"');
    expect(html).toContain('href="https://github.com/wonderful-guy"');
    expect(html).toContain('href="https://tipme-app.com"');
  });

  it('lists every project with a link to its repo', () => {
    for (const p of projects) expect(html).toContain(`href="${repoUrl(p.repo)}"`);
  });

  it('shows featured projects first in their group', () => {
    const fintech = orderedProjects('fintech');
    expect(fintech[0]?.featured).toBe(true);
    const firstPlain = fintech.findIndex((p) => !p.featured);
    expect(fintech.slice(firstPlain).every((p) => !p.featured)).toBe(true);
  });

  it('has unique repos and well-formed demo links', () => {
    expect(new Set(projects.map((p) => p.repo)).size).toBe(projects.length);
    for (const p of projects) {
      expect(p.repo).toMatch(/^[a-z0-9.-]+$/);
      if (p.demo) expect(p.demo).toMatch(/^https:\/\/wonderful-guy\.github\.io\/[a-z0-9-]+\/$/);
    }
  });

  it('contains no phone number, street address or personal email', () => {
    expect(text).not.toMatch(/\(?\d{3}\)?[ .-]\d{3}[ .-]\d{4}/);
    expect(text).not.toMatch(/\d+ \w+ (Street|St\.|Avenue|Ave\.|Blvd|Road|Rd\.)/i);
    expect(html).not.toMatch(/@gmail\.com/);
  });

  it('keeps Roman\'s voice: no em dashes or marketing words', () => {
    expect(html).not.toContain('—');
    expect(text).not.toMatch(/\b(blazing|seamless|cutting-edge|revolutionary|robust|world-class)\b/i);
  });

  it('is small, self-contained and readable without JavaScript', () => {
    expect(html.match(/<script/gi)?.length).toBe(1);
    expect(html).not.toMatch(/<script[^>]+src=/i);
    expect(html).not.toMatch(/<link[^>]+stylesheet/i);
    expect(html).toContain('class="no-js"');
    expect(Buffer.byteLength(html)).toBeLessThan(60_000);
  });

  it('offers a filter button for every group and for live demos', () => {
    for (const f of ['all', 'fintech', 'tools', 'apps', 'demo']) expect(html).toContain(`data-filter="${f}"`);
    expect(html.match(/<li class="card/g)?.length).toBe(projects.length);
  });

  it('has the basics for accessibility and sharing', () => {
    expect(html).toContain('<html lang="en"');
    expect(html).toMatch(/<meta name="viewport"/);
    expect(html).toMatch(/<meta name="description" content="[^"]{40,}"/);
    expect(html).toContain('color-scheme:light');
    expect(html).toContain('prefers-reduced-motion:reduce');
  });

  it('has a screenshot file for every project that shows one', () => {
    for (const p of projects.filter((x) => x.shot)) expect(existsSync(`shots/${p.repo}.jpg`), p.repo).toBe(true);
  });

  it('describes Tipme with concrete highlights', () => {
    expect(tipme.highlights.length).toBeGreaterThanOrEqual(5);
    for (const h of tipme.highlights) expect(text).toContain(h);
    expect(profile.intro.length).toBeGreaterThan(80);
  });
});

describe('helpers', () => {
  it('escapes HTML', () => {
    expect(esc(`<a href="x">'&'</a>`)).toBe('&lt;a href=&quot;x&quot;&gt;&#39;&amp;&#39;&lt;/a&gt;');
  });

  it('renders a card with code and demo links', () => {
    const card = projectCard({ repo: 'x', title: 'X <y>', summary: 's', stack: ['A', 'B'], demo: 'https://wonderful-guy.github.io/x/', group: 'apps' });
    expect(card).toContain('X &lt;y&gt;');
    expect(card).toContain('>Live demo<');
    expect(card).toContain('<span class="chip">A</span><span class="chip">B</span>');
  });

  it('renders a 404 page', () => {
    expect(render404()).toContain('Page not found');
  });
});
