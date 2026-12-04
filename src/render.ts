import { GITHUB_USER, groups, profile, projects, skills, tipme, type Project } from './data.js';

/** Escapes text for HTML element content and attribute values. */
export function esc(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function repoUrl(repo: string): string {
  return `https://github.com/${GITHUB_USER}/${repo}`;
}

function external(href: string, label: string, extra = ''): string {
  return `<a href="${esc(href)}" rel="noopener"${extra}>${esc(label)}</a>`;
}

export function projectCard(p: Project): string {
  const links = [external(repoUrl(p.repo), 'Code')];
  if (p.demo) links.push(external(p.demo, 'Live demo'));
  return `<li class="card">
  <h3>${external(repoUrl(p.repo), p.title)}</h3>
  <p>${esc(p.summary)}</p>
  <p class="meta"><span class="stack">${p.stack.map(esc).join(' · ')}</span><span class="links">${links.join(' ')}</span></p>
</li>`;
}

export function orderedProjects(group: Project['group']): Project[] {
  return projects.filter((p) => p.group === group).sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
}

const CSS = `
:root{--bg:#fff;--fg:#1a1a1a;--muted:#5c5c5c;--line:#e6e6e6;--card:#fafafa;--accent:#0b5fff}
@media (prefers-color-scheme:dark){:root{--bg:#111;--fg:#ececec;--muted:#a3a3a3;--line:#2a2a2a;--card:#181818;--accent:#7aa7ff}}
*{box-sizing:border-box}
body{margin:0;background:var(--bg);color:var(--fg);font:16px/1.6 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;-webkit-font-smoothing:antialiased}
main{max-width:760px;margin:0 auto;padding:56px 20px 80px}
a{color:var(--accent);text-decoration:none}a:hover{text-decoration:underline}
a:focus-visible{outline:2px solid var(--accent);outline-offset:2px;border-radius:2px}
h1{font-size:2rem;line-height:1.2;margin:0 0 4px}
h2{font-size:1.1rem;margin:48px 0 16px;padding-bottom:8px;border-bottom:1px solid var(--line)}
h3{font-size:1rem;margin:0 0 4px}
p{margin:0 0 12px}
.role{color:var(--muted);margin-bottom:20px}
.nav{display:flex;flex-wrap:wrap;gap:16px;margin:16px 0 0;padding:0;list-style:none}
.note{color:var(--muted)}
ul.cards{list-style:none;padding:0;margin:0;display:grid;gap:12px}
.card{background:var(--card);border:1px solid var(--line);border-radius:8px;padding:16px}
.card p{margin:0}
.meta{display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-top:10px!important;font-size:.875rem;color:var(--muted)}
.links a{margin-left:12px}
.feature{border:1px solid var(--line);border-radius:8px;padding:20px}
.feature ul{margin:8px 0 12px;padding-left:20px}
.feature li{margin:4px 0}
dl{display:grid;grid-template-columns:140px 1fr;gap:6px 16px;margin:0}
dt{font-weight:600}dd{margin:0;color:var(--muted)}
footer{margin-top:56px;color:var(--muted);font-size:.875rem}
@media (max-width:560px){dl{grid-template-columns:1fr}dd{margin-bottom:8px}.links a{margin-left:0;margin-right:12px}}
`;

export function renderPage(): string {
  const groupSections = (Object.keys(groups) as Project['group'][])
    .map(
      (g) => `<section aria-labelledby="g-${g}">
<h2 id="g-${g}">${esc(groups[g])}</h2>
<ul class="cards">
${orderedProjects(g).map(projectCard).join('\n')}
</ul>
</section>`,
    )
    .join('\n');

  const description = `${profile.name}: ${profile.role.toLowerCase()} building payment systems with TypeScript, React Native, Node.js and Postgres.`;

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(profile.name)} · ${esc(profile.role)}</title>
<meta name="description" content="${esc(description)}">
<meta property="og:title" content="${esc(profile.name)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:type" content="website">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='6' fill='%230b5fff'/%3E%3Ctext x='16' y='22' font-size='16' text-anchor='middle' fill='white' font-family='Arial' font-weight='700'%3ERB%3C/text%3E%3C/svg%3E">
<style>${CSS.trim()}</style>
</head>
<body>
<main>
<header>
<h1>${esc(profile.name)}</h1>
<p class="role">${esc(profile.role)} · ${esc(profile.location)}</p>
<p>${esc(profile.intro)}</p>
<p class="note">${esc(profile.lookingFor)}</p>
<ul class="nav">${profile.links.map((l) => `<li>${external(l.href, l.label)}</li>`).join('')}</ul>
</header>

<section aria-labelledby="tipme">
<h2 id="tipme">Featured work</h2>
<div class="feature">
<h3>${external(tipme.href, tipme.name)}</h3>
<p>${esc(tipme.summary)}</p>
<ul>${tipme.highlights.map((h) => `<li>${esc(h)}</li>`).join('')}</ul>
<p class="meta"><span class="stack">${tipme.stack.map(esc).join(' · ')}</span><span class="links">${external(tipme.href, 'tipme-app.com')}</span></p>
</div>
</section>

<section aria-labelledby="oss">
<h2 id="oss">Open source</h2>
<p class="note">Everything below is MIT licensed, tested, and runs with <code>npm install</code> and <code>npm start</code> or <code>npm test</code>.</p>
</section>
${groupSections}

<section aria-labelledby="skills">
<h2 id="skills">What I work with</h2>
<dl>${skills.map((s) => `<dt>${esc(s.area)}</dt><dd>${esc(s.items)}</dd>`).join('')}</dl>
</section>

<footer>
<p>Reach me on ${external('https://www.linkedin.com/in/deserwantus', 'LinkedIn')}. Source of this page: ${external(repoUrl(`${GITHUB_USER}.github.io`), 'GitHub')}.</p>
<p>© ${new Date().getFullYear()} ${esc(profile.name)}</p>
</footer>
</main>
</body>
</html>
`;
}

export function render404(): string {
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Not found · ${esc(profile.name)}</title><style>${CSS.trim()}</style></head><body><main><h1>Page not found</h1><p><a href="/">Back to the home page</a></p></main></body></html>\n`;
}
