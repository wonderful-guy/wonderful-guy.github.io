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

const ICON = {
  arrow: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4"/></svg>',
  code: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M5.5 4 2 8l3.5 4M10.5 4 14 8l-3.5 4"/></svg>',
  play: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M5 3.5v9l7-4.5z"/></svg>',
  check: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="m3.5 8.5 3 3 6-7"/></svg>',
  pin: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 1.8 9.9 5.7l4.3.6-3.1 3 .7 4.3L8 11.6l-3.8 2 .7-4.3-3.1-3 4.3-.6z"/></svg>',
};

const chips = (items: string[]): string => `<span class="chips">${items.map((s) => `<span class="chip">${esc(s)}</span>`).join('')}</span>`;

/** Screenshots are small JPEG copies kept in this repo under shots/. */
export function screenshotUrl(repo: string): string {
  return `shots/${repo}.jpg`;
}

export function projectCard(p: Project): string {
  const tags = [p.group, p.demo ? 'demo' : '', p.featured ? 'pinned' : ''].filter(Boolean).join(' ');
  const shot = p.shot
    ? `<a class="shot" href="${esc(p.demo ?? repoUrl(p.repo))}" rel="noopener" tabindex="-1" aria-hidden="true"><img src="${esc(screenshotUrl(p.repo))}" alt="" loading="lazy" decoding="async" width="800" height="563"></a>`
    : `<div class="shot ph" aria-hidden="true"><span><i>$</i> npm test<b>${esc(p.repo)}</b></span></div>`;
  const links = [`<a class="btn sm" href="${esc(repoUrl(p.repo))}" rel="noopener" aria-label="Code of ${esc(p.title)}">${ICON.code}Code</a>`];
  if (p.demo) links.unshift(`<a class="btn sm primary" href="${esc(p.demo)}" rel="noopener" aria-label="Live demo of ${esc(p.title)}">${ICON.play}Live demo</a>`);
  return `<li class="card reveal" data-tags="${tags}">
  ${shot}<div class="card-body">
  <p class="kicker">${esc(groups[p.group])}${p.featured ? `<span class="pinned">${ICON.pin}Pinned</span>` : ''}</p>
  <h3>${external(repoUrl(p.repo), p.title)}</h3>
  <p class="summary">${esc(p.summary)}</p>
  ${chips(p.stack)}
  <p class="links">${links.join('')}</p>
  </div>
</li>`;
}

export function orderedProjects(group: Project['group']): Project[] {
  return projects.filter((p) => p.group === group).sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
}

const CSS = `
:root{color-scheme:light;--bg:#f6f7fb;--surface:#fff;--ink:#0f172a;--ink2:#334155;--muted:#64748b;--line:#e7e9f0;--accent:#3b5bfd;--accent-ink:#2540d9;--accent-soft:#eef1ff;--pos:#0f9f6e;--pos-soft:#e7f8f1;--r:12px;--rl:18px;--s1:0 1px 2px rgba(15,23,42,.05),0 1px 1px rgba(15,23,42,.03);--s2:0 6px 16px -6px rgba(15,23,42,.1),0 2px 4px rgba(15,23,42,.04);--s3:0 18px 40px -12px rgba(15,23,42,.18),0 4px 10px rgba(15,23,42,.05);--ease:cubic-bezier(.2,.8,.2,1)}
*{box-sizing:border-box}
html{scroll-behavior:smooth;scroll-padding-top:76px}
body{margin:0;color:var(--ink);background:radial-gradient(1200px 600px at 10% -10%,#e9edff 0,transparent 60%),radial-gradient(900px 500px at 100% 0,#e6f7f1 0,transparent 55%),var(--bg);background-repeat:no-repeat;font:16px/1.6 Inter,system-ui,-apple-system,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;-webkit-font-smoothing:antialiased}
a{color:var(--accent-ink);text-decoration:none}
a:focus-visible,button:focus-visible{outline:0;box-shadow:0 0 0 3px rgba(59,91,253,.3);border-radius:8px}
svg{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round;flex:none}
.wrap{max-width:1080px;margin:0 auto;padding:0 20px}
.top{position:sticky;top:0;z-index:5;background:rgba(255,255,255,.8);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);border-bottom:1px solid var(--line)}
.top .wrap{display:flex;align-items:center;gap:20px;height:60px}
.brand{display:flex;align-items:center;gap:10px;font-weight:650;color:var(--ink);letter-spacing:-.01em}
.mark{display:grid;place-items:center;width:32px;height:32px;border-radius:10px;background:linear-gradient(135deg,#3b5bfd,#6b83ff);color:#fff;font-size:13px;font-weight:700;box-shadow:var(--s2)}
.top nav{margin-left:auto;display:flex;gap:4px}
.top nav a{padding:6px 12px;border-radius:999px;color:var(--ink2);font-size:.9rem;transition:background .14s var(--ease),color .14s var(--ease)}
.top nav a:hover{background:var(--accent-soft);color:var(--accent-ink)}
.hero{padding-block:72px 40px}
.status{display:inline-flex;align-items:center;gap:10px;padding:6px 14px;border-radius:18px;margin:0;background:var(--surface);border:1px solid var(--line);box-shadow:var(--s1);font-size:.875rem;color:var(--ink2)}
.dot{flex:none;width:8px;height:8px;border-radius:50%;background:var(--pos);box-shadow:0 0 0 0 rgba(15,159,110,.5);animation:pulse 2.2s infinite}
@keyframes pulse{70%{box-shadow:0 0 0 8px rgba(15,159,110,0)}100%{box-shadow:0 0 0 0 rgba(15,159,110,0)}}
h1{font-size:clamp(2.4rem,6vw,3.6rem);line-height:1.05;letter-spacing:-.035em;margin:22px 0 8px}
.role{font-size:1.15rem;color:var(--muted);margin:0 0 18px}
.intro{max-width:680px;font-size:1.1rem;color:var(--ink2);margin:0 0 26px}
.cta{display:flex;flex-wrap:wrap;gap:10px}
.btn{display:inline-flex;align-items:center;gap:8px;padding:10px 18px;border-radius:999px;border:1px solid var(--line);background:var(--surface);color:var(--ink);font-weight:550;font-size:.95rem;box-shadow:var(--s1);transition:transform .14s var(--ease),box-shadow .22s var(--ease),background .14s var(--ease),border-color .14s var(--ease)}
.btn:hover{transform:translateY(-1px);box-shadow:var(--s2);border-color:#d5d9e3}
.btn:active{transform:scale(.98)}
.btn.primary{background:var(--accent);border-color:var(--accent);color:#fff;box-shadow:inset 0 1px 0 rgba(255,255,255,.25),var(--s2)}
.btn.primary:hover{background:var(--accent-ink);border-color:var(--accent-ink)}
.btn.sm{padding:6px 13px;font-size:.85rem}
.btn svg{transition:transform .22s var(--ease)}
.btn:hover .go{transform:translateX(3px)}
.stats{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin:44px 0 0;padding:0;list-style:none}
.stat{background:var(--surface);border:1px solid var(--line);border-radius:var(--rl);padding:18px 20px;box-shadow:var(--s1)}
.stat b{display:block;font-size:1.9rem;line-height:1.1;letter-spacing:-.03em;font-variant-numeric:tabular-nums}
.stat span{font-size:.85rem;color:var(--muted)}
section{padding-block:44px 20px}
h2{font-size:1.6rem;letter-spacing:-.025em;margin:0 0 6px}
.lead{color:var(--muted);margin:0 0 22px;max-width:640px}
code{font:.85em ui-monospace,"SF Mono",Menlo,Consolas,monospace;background:var(--accent-soft);color:var(--accent-ink);padding:2px 6px;border-radius:6px}
.feature{position:relative;overflow:hidden;background:var(--surface);border:1px solid var(--line);border-radius:24px;padding:32px;box-shadow:var(--s2)}
.feature:before{content:"";position:absolute;inset:0 0 auto 0;height:4px;background:linear-gradient(90deg,#3b5bfd,#0f9f6e)}
.feature h3{font-size:1.5rem;letter-spacing:-.02em;margin:0 0 6px}
.feature h3 a{color:var(--ink)}
.feature>p{color:var(--ink2);max-width:720px;margin:0 0 18px}
.ticks{list-style:none;margin:0 0 22px;padding:0;display:grid;grid-template-columns:1fr 1fr;gap:10px 28px}
.ticks li{display:flex;gap:10px;align-items:flex-start;color:var(--ink2);font-size:.95rem}
.ticks svg{margin-top:4px;padding:2px;width:18px;height:18px;border-radius:50%;background:var(--pos-soft);color:var(--pos);stroke-width:2}
.row{display:flex;flex-wrap:wrap;gap:14px;align-items:center;justify-content:space-between}
.chips{display:flex;flex-wrap:wrap;gap:6px}
.chip{font-size:.78rem;padding:3px 10px;border-radius:999px;background:#f1f3f9;color:var(--ink2);white-space:nowrap}
.filters{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 20px;padding:5px;background:var(--surface);border:1px solid var(--line);border-radius:999px;width:fit-content;max-width:100%;box-shadow:var(--s1)}
.filters button{font:inherit;font-size:.9rem;font-weight:550;border:0;background:none;color:var(--ink2);padding:7px 14px;border-radius:999px;cursor:pointer;transition:background .22s var(--ease),color .14s var(--ease)}
.filters button:hover{color:var(--accent-ink)}
.filters button[aria-pressed=true]{background:var(--accent);color:#fff;box-shadow:var(--s2)}
.filters i{font-style:normal;opacity:.65;margin-left:6px;font-variant-numeric:tabular-nums}
.no-js .filters{display:none}
ul.cards{list-style:none;padding:0;margin:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(310px,1fr));gap:16px}
.card{position:relative;display:flex;flex-direction:column;background:var(--surface);border:1px solid var(--line);border-radius:var(--rl);box-shadow:var(--s1);overflow:hidden;transition:transform .22s var(--ease),box-shadow .22s var(--ease),border-color .22s var(--ease)}
.card:after{content:"";position:absolute;inset:0;pointer-events:none;opacity:0;transition:opacity .3s;background:radial-gradient(360px circle at var(--mx,50%) var(--my,0%),rgba(59,91,253,.09),transparent 60%)}
.card:hover{transform:translateY(-3px);box-shadow:var(--s3);border-color:#d5d9e3}
.card:hover:after{opacity:1}
.card[hidden]{display:none}
.shot{display:block;aspect-ratio:16/10;overflow:hidden;background:#eef1f7;border-bottom:1px solid var(--line)}
.shot img{width:100%;height:100%;object-fit:cover;object-position:top;display:block;transition:transform .6s var(--ease)}
.card:hover .shot img{transform:scale(1.04)}
.ph{display:grid;place-items:center;background:radial-gradient(420px 200px at 0 0,#e3e8ff,transparent 70%),radial-gradient(380px 200px at 100% 100%,#dff5ec,transparent 70%),#f4f6fb;background-size:auto}
.ph span{display:block;font:500 .8rem ui-monospace,"SF Mono",Menlo,Consolas,monospace;color:var(--muted);padding:14px 18px;background:rgba(255,255,255,.75);border:1px solid var(--line);border-radius:12px;box-shadow:var(--s2);transition:transform .22s var(--ease)}
.ph i{font-style:normal;color:var(--pos)}
.ph b{display:block;margin-top:6px;font-size:1.05rem;color:var(--ink);letter-spacing:-.01em}
.card:hover .ph span{transform:translateY(-2px) scale(1.03)}
.card-body{display:flex;flex-direction:column;gap:10px;padding:18px 20px 20px;flex:1}
.card p{margin:0}
.kicker{display:flex;justify-content:space-between;align-items:center;font-size:.72rem;font-weight:650;letter-spacing:.07em;text-transform:uppercase;color:var(--muted)}
.pinned{display:inline-flex;align-items:center;gap:4px;padding:2px 9px;border-radius:999px;background:var(--accent-soft);color:var(--accent-ink);letter-spacing:.02em;text-transform:none}
.pinned svg{width:12px;height:12px;fill:currentColor;stroke:none}
.card h3{font-size:1.08rem;letter-spacing:-.015em;margin:0}
.card h3 a{color:var(--ink)}
.card h3 a:hover{color:var(--accent-ink)}
.summary{color:var(--ink2);font-size:.93rem;flex:1}
.links{display:flex;gap:8px;margin-top:4px!important;position:relative;z-index:1}
.skills{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:16px;margin:0}
.skill{background:var(--surface);border:1px solid var(--line);border-radius:var(--rl);padding:20px;box-shadow:var(--s1)}
.skill dt{font-weight:650;margin-bottom:6px}
.skill dd{margin:0;color:var(--ink2);font-size:.93rem}
footer{margin-top:40px;padding:28px 0 48px;border-top:1px solid var(--line);color:var(--muted);font-size:.9rem}
footer .wrap{display:flex;flex-wrap:wrap;gap:8px 24px;justify-content:space-between}
footer p{margin:0}
.js .reveal{opacity:0;transform:translateY(14px)}
.js .reveal.in{opacity:1;transform:none;transition:opacity .5s var(--ease) var(--d,0ms),transform .5s var(--ease) var(--d,0ms),box-shadow .22s var(--ease),border-color .22s var(--ease)}
.js .card.reveal.in:hover{transform:translateY(-3px)}
@media (max-width:720px){.top nav a:not(.keep){display:none}.hero{padding-block:44px 24px}.stats{grid-template-columns:1fr 1fr}.ticks{grid-template-columns:1fr}.feature{padding:22px}.filters{border-radius:20px}}
@media (prefers-reduced-motion:reduce){html{scroll-behavior:auto}*,*:before,*:after{animation:none!important;transition:none!important}.js .reveal{opacity:1;transform:none}}
`;

/** Progressive enhancement only: the page reads fine with scripts off. */
const JS = `
(function(){var d=document,r=d.documentElement;r.className='js';
var cards=[].slice.call(d.querySelectorAll('.card'));
var io='IntersectionObserver'in window?new IntersectionObserver(function(es){var n=0;es.forEach(function(e){if(e.isIntersecting){e.target.style.setProperty('--d',(n++*45)+'ms');e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -40px 0px'}):null;
[].forEach.call(d.querySelectorAll('.reveal'),function(el){io?io.observe(el):el.classList.add('in')});
cards.forEach(function(c){c.addEventListener('pointermove',function(e){var b=c.getBoundingClientRect();c.style.setProperty('--mx',(e.clientX-b.left)+'px');c.style.setProperty('--my',(e.clientY-b.top)+'px')})});
var btns=[].slice.call(d.querySelectorAll('.filters button')),live=d.getElementById('count');
function apply(f){cards.forEach(function(c){c.hidden=f!=='all'&&c.getAttribute('data-tags').split(' ').indexOf(f)<0;if(!c.hidden)c.classList.add('in')});
btns.forEach(function(b){b.setAttribute('aria-pressed',String(b.getAttribute('data-filter')===f))});
live.textContent=cards.filter(function(c){return!c.hidden}).length+' projects shown'}
btns.forEach(function(b){b.addEventListener('click',function(){var f=b.getAttribute('data-filter');
if(d.startViewTransition&&!matchMedia('(prefers-reduced-motion: reduce)').matches)d.startViewTransition(function(){apply(f)});else apply(f)})});
var nums=[].slice.call(d.querySelectorAll('[data-count]'));
if(!matchMedia('(prefers-reduced-motion: reduce)').matches)nums.forEach(function(el){var to=+el.getAttribute('data-count'),suf=el.getAttribute('data-suffix')||'',t0=performance.now();
(function step(t){var p=Math.min(1,(t-t0)/900),v=Math.round(to*(1-Math.pow(1-p,3)));el.textContent=v+suf;if(p<1)requestAnimationFrame(step)})(t0)});
})();
`;

export function renderPage(): string {
  const all = (Object.keys(groups) as Project['group'][]).flatMap(orderedProjects);
  const demos = projects.filter((p) => p.demo).length;
  const filters: [string, string, number][] = [
    ['all', 'All', projects.length],
    ['fintech', 'Fintech', projects.filter((p) => p.group === 'fintech').length],
    ['tools', 'Developer tools', projects.filter((p) => p.group === 'tools').length],
    ['apps', 'Other', projects.filter((p) => p.group === 'apps').length],
    ['demo', 'Live demos', demos],
  ];
  const stats: [number, string, string][] = [
    [13, '+', 'years building products'],
    [projects.length, '', 'open source projects'],
    [demos, '', 'live demos to try'],
    [1, '', 'payments platform shipped solo'],
  ];

  const description = `${profile.name}: ${profile.role.toLowerCase()} building payment systems with TypeScript, React Native, Node.js and Postgres.`;

  return `<!doctype html>
<html lang="en" class="no-js">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(profile.name)} · ${esc(profile.role)}</title>
<meta name="description" content="${esc(description)}">
<meta property="og:title" content="${esc(profile.name)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:type" content="website">
<meta name="theme-color" content="#f6f7fb">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='8' fill='%233b5bfd'/%3E%3Ctext x='16' y='22' font-size='15' text-anchor='middle' fill='white' font-family='Arial' font-weight='700'%3ERB%3C/text%3E%3C/svg%3E">
<style>${CSS.trim()}</style>
</head>
<body>
<div class="top"><div class="wrap">
<a class="brand" href="#top"><span class="mark" aria-hidden="true">RB</span>${esc(profile.name)}</a>
<nav aria-label="Sections"><a href="#work">Work</a><a href="#projects">Projects</a><a href="#skills">Skills</a><a class="keep" href="https://www.linkedin.com/in/deserwantus" rel="noopener">LinkedIn</a></nav>
</div></div>
<main id="top">
<header class="hero wrap">
<p class="status"><span class="dot" aria-hidden="true"></span>${esc(profile.lookingFor)}</p>
<h1>${esc(profile.name)}</h1>
<p class="role">${esc(profile.role)} · ${esc(profile.location)}</p>
<p class="intro">${esc(profile.intro)}</p>
<p class="cta"><a class="btn primary" href="#projects">See the projects<span class="go">${ICON.arrow}</span></a>${profile.links.map((l) => `<a class="btn" href="${esc(l.href)}" rel="noopener">${esc(l.label)}</a>`).join('')}</p>
<ul class="stats">${stats.map(([n, suf, label]) => `<li class="stat reveal"><b data-count="${n}" data-suffix="${suf}">${n}${suf}</b><span>${esc(label)}</span></li>`).join('')}</ul>
</header>

<section id="work" class="wrap" aria-labelledby="work-h">
<h2 id="work-h">Featured work</h2>
<p class="lead">The product I designed, built and run myself.</p>
<div class="feature reveal">
<h3>${external(tipme.href, tipme.name)}</h3>
<p>${esc(tipme.summary)}</p>
<ul class="ticks">${tipme.highlights.map((h) => `<li>${ICON.check}<span>${esc(h)}</span></li>`).join('')}</ul>
<div class="row">${chips(tipme.stack)}<a class="btn primary" href="${esc(tipme.href)}" rel="noopener">tipme-app.com<span class="go">${ICON.arrow}</span></a></div>
</div>
</section>

<section id="projects" class="wrap" aria-labelledby="oss">
<h2 id="oss">Open source</h2>
<p class="lead">Everything below is MIT licensed, tested, and runs with <code>npm install</code> and <code>npm start</code> or <code>npm test</code>.</p>
<div class="filters" role="group" aria-label="Filter projects">${filters.map(([f, label, n], i) => `<button type="button" data-filter="${f}" aria-pressed="${i === 0}">${esc(label)}<i>${n}</i></button>`).join('')}</div>
<p id="count" class="sr" role="status" style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)"></p>
<ul class="cards">
${all.map(projectCard).join('\n')}
</ul>
</section>

<section id="skills" class="wrap" aria-labelledby="skills-h">
<h2 id="skills-h">What I work with</h2>
<p class="lead">The tools I reach for most.</p>
<dl class="skills">${skills.map((s) => `<div class="skill reveal"><dt>${esc(s.area)}</dt><dd>${esc(s.items)}</dd></div>`).join('')}</dl>
</section>
</main>
<footer><div class="wrap">
<p>Reach me on ${external('https://www.linkedin.com/in/deserwantus', 'LinkedIn')}. Source of this page: ${external(repoUrl(`${GITHUB_USER}.github.io`), 'GitHub')}.</p>
<p>© ${new Date().getFullYear()} ${esc(profile.name)}</p>
</div></footer>
<script>${JS.trim()}</script>
</body>
</html>
`;
}

export function render404(): string {
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Not found · ${esc(profile.name)}</title><style>${CSS.trim()}</style></head><body><main class="wrap hero"><h1>Page not found</h1><p class="cta"><a class="btn primary" href="/">Back to the home page</a></p></main></body></html>\n`;
}
