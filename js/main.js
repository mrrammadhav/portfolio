/* Portfolio script.
   1. Builds the whole page from js/data.js (edit that file, not this one).
   2. Fetches each repo README listed in data.js and turns it into a project tile.
   3. Wires up menu, dark mode, scroll effects, contact form, etc. */
(function siteScript(){
  var D = window.PORTFOLIO_DATA;
  var site = document.getElementById('site');
  var root = document.documentElement, body = document.body;

  if (!D || !site){
    if (site) site.innerHTML = '<p style="padding:80px 20px;text-align:center;font-family:sans-serif">Could not read js/data.js. Check it for a missing quote or comma.</p>';
    return;
  }

  var P = D.profile || {};
  var PR = D.projects || {};
  var G = PR.groups || {};

  /* ---------- small helpers ---------- */
  function esc(s){
    return String(s == null ? '' : s).replace(/[&<>"']/g, function(c){
      return {'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c];
    });
  }
  function arr(a){ return Array.isArray(a) ? a : []; }
  function link(u){ u = String(u || '').trim(); return /^(https?:\/\/|assets\/)/i.test(u) ? u : ''; }

  var PATHS = {
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
    study: '<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3 2 9 2 12 0v-5"/>',
    work: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2M3 13h18"/>',
    calendar: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M18 6l-2.5 2.5M8.5 15.5L6 18"/>',
    location: '<path d="M12 21s-7-6.5-7-12a7 7 0 0 1 14 0c0 5.5-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
    code: '<path d="M8 8l-4 4 4 4M16 8l4 4-4 4M14 5l-4 14"/>',
    download: '<path d="M12 4v12M6 10l6 6 6-6M4 20h16"/>',
    send: '<path d="M4 12l16-8-6 16-3-7z"/>',
    ext: '<path d="M7 17L17 7M9 7h8v8"/>',
    dot: '<circle cx="12" cy="12" r="3"/>'
  };
  function icon(k){ return '<svg class="i" viewBox="0 0 24 24" aria-hidden="true">' + (PATHS[k] || PATHS.dot) + '</svg>'; }

  function chips(list){
    return '<ul class="chips">' + arr(list).map(function(x){ return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>';
  }
  function section(id, eyebrow, title, inner){
    return '<section id="' + id + '" class="sec"><div class="wrap"><div class="sh rv"><p class="eyebrow">' + esc(eyebrow) +
      '</p><h2>' + esc(title) + '</h2></div><div class="sb">' + inner + '</div></div></section>';
  }

  /* ---------- page sections built from data.js ---------- */
  var skillGroups = arr(D.skills), certs = arr(D.certifications), edu = arr(D.education);
  var solved = arr(D.solved).filter(function(s){ return link(s.url) && String(s.url).indexOf('YOUR_') < 0; });
  /* live counts written daily by the GitHub Action into js/stats.js; data.js counts are the fallback */
  var live = (window.PORTFOLIO_STATS && window.PORTFOLIO_STATS.counts) || {};
  solved.forEach(function(s){
    var n = parseInt(live[s.site], 10);
    if (!isNaN(n)) s.count = n;
  });
  var skillCount = skillGroups.reduce(function(n, g){ return n + arr(g.items).length; }, 0);

  function heroHTML(){
    var res = D.resume && D.resume.file
      ? '<a class="btn ghost" href="' + esc(D.resume.file) + '" download>' + icon('download') + 'Resume</a>' : '';
    var stats =
      '<a class="stat stat-link" href="#projects" title="Go to Projects"><b id="statProjects">0</b><span>Projects</span></a>' +
      '<a class="stat stat-link" href="#certifications" title="Go to Certifications"><b>' + certs.length + '</b><span>Certifications</span></a>' +
      '<a class="stat stat-link" href="#skills" title="Go to Skills"><b>' + skillCount + '</b><span>Skills</span></a>';
    if (solved.length){
      stats += '<div class="stat solved" id="solved"><button class="solved-btn" id="solvedBtn" type="button" aria-haspopup="true" aria-expanded="false" aria-controls="solvedMenu" title="View my coding profiles"><b id="solvedTotal">0</b><span>Problems Solved</span></button>' +
        '<div class="solved-menu" id="solvedMenu" role="menu" hidden>' +
        solved.map(function(s){
          return '<a role="menuitem" class="solved-row" href="' + esc(link(s.url)) + '" target="_blank" rel="noopener" data-count="' + (parseInt(s.count, 10) || 0) + '"><span>' + esc(s.site) + '</span><b>0</b></a>';
        }).join('') + '</div></div>';
    }
    var social = '';
    if (P.email) social += '<a class="social" href="mailto:' + esc(P.email) + '" aria-label="Email">' + icon('mail') + '<span>Email</span></a>';
    arr(P.social).forEach(function(s){
      if (!link(s.url)) return;
      social += '<a class="social" href="' + esc(link(s.url)) + '" target="_blank" rel="noopener noreferrer" aria-label="' + esc(s.label) + '">' + icon('code') + '<span>' + esc(s.label) + '</span></a>';
    });
    return '<section id="home" class="hero"><div class="wrap hero-inner">' +
      '<div class="hero-photo rv"><span class="initials">' + esc(P.initials || '') + '</span></div>' +
      '<div class="hero-text rv"><p class="eyebrow">Hi, I\'m</p><h1>' + esc(P.name) + '</h1>' +
      (P.headline ? '<p class="headline">' + esc(P.headline) + '</p>' : '') +
      (P.meta ? '<p class="meta">' + esc(P.meta) + '</p>' : '') +
      '<div class="ctas"><a class="btn primary" href="#projects">View projects</a>' + res + '</div></div>' +
      '<div class="hero-stats rv">' + stats + '</div>' +
      '<div class="hero-social rv">' + social + '</div></div></section>';
  }

  function aboutHTML(){
    var A = D.about || {};
    if (!A.lead && !arr(A.facts).length) return '';
    var left = (A.lead ? '<p class="lead">' + esc(A.lead) + '</p>' : '') +
      (arr(A.interests).length ? '<p class="label">Interests</p>' + chips(A.interests) : '');
    var facts = arr(A.facts).map(function(f){
      return '<div class="fact">' + icon(f.icon) + '<div><b>' + esc(f.label) + '</b>' + esc(f.value) + '</div></div>';
    }).join('');
    return section('about', 'About', 'A little about me',
      '<div class="about"><div class="rv">' + left + '</div>' + (facts ? '<div class="card facts rv">' + facts + '</div>' : '') + '</div>');
  }

  function solvedCardHTML(){
    if (!solved.length) return '';
    var sum = solved.reduce(function(n, s){ return n + (parseInt(s.count, 10) || 0); }, 0);
    return '<div class="card rv"><h3>' + icon('code') + 'Problems solved <span class="cnt">' + sum + '</span></h3><ul class="ps-list">' +
      solved.map(function(s){
        return '<li><a href="' + esc(link(s.url)) + '" target="_blank" rel="noopener noreferrer"><span>' + esc(s.site) + '</span><b>' +
          (parseInt(s.count, 10) || 0) + '</b></a></li>';
      }).join('') + '</ul></div>';
  }

  function skillsHTML(){
    if (!skillCount && !solved.length) return '';
    return section('skills', 'Skills', 'What I work with', '<div class="skillgroups">' +
      skillGroups.filter(function(g){ return arr(g.items).length; }).map(function(g){
        return '<div class="card rv"><h3>' + icon('code') + esc(g.group) + '</h3>' + chips(g.items) + '</div>';
      }).join('') + solvedCardHTML() + '</div>');
  }

  function eduHTML(){
    if (!edu.length) return '';
    return section('education', 'Education', 'Where I study', '<div class="list">' + edu.map(function(e){
      return '<article class="card entry rv"><div class="entry-head"><div><h3>' + esc(e.school) + '</h3><p class="org">' + esc(e.degree) +
        '</p></div><span class="when">' + esc(e.years) + '</span></div>' + (e.score ? '<span class="score">' + esc(e.score) + '</span>' : '') + '</article>';
    }).join('') + '</div>');
  }

  function certHTML(){
    if (!certs.length) return '';
    return section('certifications', 'Certificates', 'Certifications', '<div class="grid">' + certs.map(function(c){
      var u = link(c.url);
      return '<article class="card cert rv"><h3>' + esc(c.name) + '</h3><p class="small muted">' +
        esc([c.issuer, c.date].filter(Boolean).join(' · ')) + '</p>' +
        (u ? '<a class="subtle-link" href="' + esc(u) + '" target="_blank" rel="noopener noreferrer">View certificate ' + icon('ext') + '</a>' : '') + '</article>';
    }).join('') + '</div>');
  }

  function resumeHTML(){
    var R = D.resume;
    if (!R || !R.file) return '';
    return section('resume', 'Resume', 'Get my resume',
      '<div class="card resume-card rv"><div><h3>' + esc(R.title || 'Resume') + '</h3><p class="muted">' + esc(R.subtitle || '') +
      '</p></div><div class="ctas" style="margin:0"><a class="btn primary" href="' + esc(R.file) + '" download>' + icon('download') + 'Download PDF</a></div></div>');
  }

  function contactHTML(){
    if (!P.email) return '';
    return section('contact', 'Contact', "Let's talk",
      '<div class="contact"><div class="rv"><p class="lead" style="margin-bottom:12px">Have a question or an opportunity? Get in touch.</p>' +
      '<div class="cline">' + icon('mail') + '<span><a href="mailto:' + esc(P.email) + '">' + esc(P.email) + '</a></span></div>' +
      (P.location ? '<div class="cline">' + icon('location') + '<span>' + esc(P.location) + '</span></div>' : '') + '</div>' +
      '<form class="card cf rv" id="cform" data-to="' + esc(P.email) + '"><div><label for="cf-n">Your name</label><input id="cf-n" name="name" autocomplete="name" required></div>' +
      '<div><label for="cf-m">Message</label><textarea id="cf-m" name="message" rows="5" required></textarea></div>' +
      '<button class="btn primary" type="submit">' + icon('send') + 'Send message</button>' +
      '<p class="small muted">Opens your email app with the message ready to send.</p></form></div>');
  }

  var projectsShell = section('projects', 'Projects', 'Things I have built',
    '<div id="projectsBody"><p class="small muted">Loading projects…</p></div>');

  site.innerHTML = heroHTML() +
    '<main class="content">' + aboutHTML() + skillsHTML() + projectsShell + eduHTML() + certHTML() + resumeHTML() + contactHTML() + '</main>' +
    '<footer class="foot"><div class="wrap">© <span id="yr"></span> ' + esc(P.name) +
    ' · Built with <a href="https://hemasri-kalaiselvan.github.io/portfolio-generator/" target="_blank" rel="noopener">Portfolio Generator</a></div></footer>';

  document.title = (P.name || 'Portfolio') + ' · Portfolio';
  var brand = document.querySelector('.brand');
  if (brand && P.name) brand.textContent = P.name;
  document.querySelectorAll('.links a').forEach(function(a){
    if (!document.getElementById(a.getAttribute('href').slice(1))) a.style.display = 'none';
  });

  /* ---------- shared effects (also used for tiles that load later) ---------- */
  var tiltOn = body.classList.contains('A-tilt') && window.matchMedia('(hover: hover)').matches &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function bindTilt(scope){
    if (!tiltOn) return;
    scope.querySelectorAll('.card:not([data-tilt])').forEach(function(c){
      c.setAttribute('data-tilt', '1');
      c.addEventListener('mousemove', function(e){
        var r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
        c.style.transform = 'perspective(800px) rotateX(' + (-y * 6) + 'deg) rotateY(' + (x * 8) + 'deg) translateY(-4px)';
        c.style.setProperty('--mx', (x + 0.5) * 100 + '%');
        c.style.setProperty('--my', (y + 0.5) * 100 + '%');
      });
      c.addEventListener('mouseleave', function(){ c.style.transform = ''; });
    });
  }

  var rvObs = null;
  if ('IntersectionObserver' in window){
    rvObs = new IntersectionObserver(function(entries){
      entries.forEach(function(en){
        if (!en.isIntersecting) return;
        var el = en.target;
        el.classList.add('in');
        rvObs.unobserve(el);
        setTimeout(function(){ el.classList.remove('rv', 'in'); }, 900);
      });
    }, {threshold: 0.08, rootMargin: '0px 0px -30px 0px'});
  }
  function watchReveal(scope){
    scope.querySelectorAll('.rv').forEach(function(el){
      if (rvObs) rvObs.observe(el); else el.classList.remove('rv');
    });
  }

  /* ---------- projects: manual tiles + tiles built from GitHub READMEs ---------- */
  var ghUser = PR.githubUser || '';
  var autoProjects = [];   // tiles built from READMEs
  var failedRepos = [];    // repos whose README could not be used
  var autoDone = false;

  function splitList(s){
    var out = [], depth = 0, cur = '';
    String(s || '').split('').forEach(function(ch){
      if (ch === '(' || ch === '[') depth++;
      if (ch === ')' || ch === ']') depth = Math.max(0, depth - 1);
      if ((ch === ',' || ch === ';') && depth === 0){ out.push(cur); cur = ''; } else cur += ch;
    });
    out.push(cur);
    return out.map(function(x){ return x.trim(); }).filter(Boolean);
  }
  function plain(s){
    return String(s || '').replace(/\[([^\]]+)\]\([^)]*\)/g, '$1').replace(/[*_`]/g, '').replace(/\s+/g, ' ').trim();
  }
  function firstUrl(s){
    var m = String(s || '').match(/https?:\/\/[^\s)>\]]+/);
    return m ? m[0].replace(/[.,;]+$/, '') : '';
  }

  /* Reads the standard README header. Returns null if there is no "# Title" line. */
  function parseReadme(md){
    var lines = String(md || '').replace(/\r/g, '').slice(0, 5000).split('\n');
    var r = {title: '', description: '', tech: [], tools: [], aiTools: [], live: '', source: ''};
    var inQuote = false, qLines = [], gotTitle = false;
    function field(line, name){
      var re = new RegExp('^\\s*(?:[-*+]\\s+)?\\*\\*\\s*(?:' + name + ')\\s*:?\\s*\\*\\*\\s*:?\\s*(.*)$', 'i');
      var m = line.match(re);
      return m ? m[1].trim() : null;
    }
    for (var i = 0; i < lines.length; i++){
      var line = lines[i], v;
      if (!gotTitle){
        var h = line.match(/^#\s+(.+?)\s*#*\s*$/);
        if (h){ r.title = plain(h[1].split(/\s+[—–-]\s+/)[0]); gotTitle = true; }
        continue;
      }
      if (/^\s*>/.test(line)){ inQuote = true; qLines.push(line.replace(/^\s*>\s?/, '')); continue; }
      if (inQuote && !r.description){ r.description = plain(qLines.join(' ')); }
      inQuote = false;
      if ((v = field(line, 'Tech')) !== null) r.tech = splitList(plain(v));
      else if ((v = field(line, 'Tools')) !== null) r.tools = splitList(plain(v));
      else if ((v = field(line, 'AI Tools?')) !== null) r.aiTools = splitList(plain(v));
      else if ((v = field(line, 'Live site|Live project|Live')) !== null) r.live = firstUrl(v);
      else if ((v = field(line, 'Repository|Source code|Source')) !== null) r.source = firstUrl(v);
    }
    if (inQuote && !r.description) r.description = plain(qLines.join(' '));
    return gotTitle && r.title ? r : null;
  }

  function fetchText(u, ms){
    return new Promise(function(resolve, reject){
      var finished = false, ctl = window.AbortController ? new AbortController() : null;
      var timer = setTimeout(function(){
        if (ctl) ctl.abort();
        if (!finished){ finished = true; reject(new Error('timeout')); }
      }, ms);
      fetch(u, ctl ? {signal: ctl.signal} : {}).then(function(res){
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res.text();
      }).then(function(t){
        clearTimeout(timer);
        if (!finished){ finished = true; resolve(t); }
      }).catch(function(e){
        clearTimeout(timer);
        if (!finished){ finished = true; reject(e); }
      });
    });
  }

  function getReadme(owner, repo){
    var key = 'pf-readme:' + owner + '/' + repo;
    try {
      var c = JSON.parse(sessionStorage.getItem(key) || 'null');
      if (c && Date.now() - c.t < 600000) return Promise.resolve(c.md);
    } catch (e) {}
    var refs = ['HEAD', 'main', 'master'];
    function attempt(i){
      if (i >= refs.length) return Promise.reject(new Error('README not found'));
      return fetchText('https://raw.githubusercontent.com/' + owner + '/' + repo + '/' + refs[i] + '/README.md', 8000)
        .catch(function(){ return attempt(i + 1); });
    }
    return attempt(0).then(function(md){
      try { sessionStorage.setItem(key, JSON.stringify({t: Date.now(), md: md.slice(0, 6000)})); } catch (e) {}
      return md;
    });
  }

  function loadRepo(spec){
    spec = String(spec || '').trim().replace(/^https?:\/\/github\.com\//i, '').replace(/\/+$/, '');
    if (!spec) return Promise.resolve(null);
    var parts = spec.split('/'), owner = parts.length > 1 ? parts[0] : ghUser, repo = parts.length > 1 ? parts[1] : parts[0];
    return getReadme(owner, repo).then(function(md){
      var p = parseReadme(md);
      if (!p){ failedRepos.push(spec + ' (README does not start with "# Title")'); return null; }
      if (!link(p.source)) p.source = 'https://github.com/' + owner + '/' + repo;
      var ai = p.aiTools.filter(function(x){ return !/^(none|n\/?a|no|nil|-|—)$/i.test(x); });
      p.aiTools = ai;
      p.category = ai.length ? 'vibe' : 'own';
      return p;
    }).catch(function(){
      failedRepos.push(spec + ' (README not found)');
      return null;
    });
  }

  function metaRow(label, list){
    list = arr(list).filter(Boolean);
    if (!list.length) return '';
    return '<div class="pmeta-row"><span class="pmeta-k">' + label + '</span>' + chips(list) + '</div>';
  }

  function tileHTML(p, tag, reveal){
    var pts = arr(p.points).length
      ? '<p class="label" style="margin:4px 0 0">Key functions</p><ul class="plist muted">' + p.points.map(function(x){
          return '<li><b>' + esc(x.title) + ':</b> ' + esc(x.text) + '</li>';
        }).join('') + '</ul>' : '';
    var live = link(p.live), src = link(p.source);
    var btns = (live ? '<a class="btn primary" href="' + esc(live) + '" target="_blank" rel="noopener noreferrer">Live project ' + icon('ext') + '</a>' : '') +
      (src ? '<a class="btn ghost" href="' + esc(src) + '" target="_blank" rel="noopener noreferrer">Source code ' + icon('ext') + '</a>' : '');
    return '<article class="card proj' + (reveal ? ' rv' : '') + '"><div class="proj-top"><span class="tag">' + esc(tag) + '</span></div>' +
      '<h3>' + esc(p.title) + '</h3>' +
      (p.description ? '<p class="muted">' + esc(p.description) + '</p>' : '') + pts +
      '<div class="pmeta">' + metaRow('Tech', p.tech) + metaRow('Tools', p.tools) + metaRow('AI Tools', p.aiTools) + '</div>' +
      (p.note ? '<p class="small muted">' + esc(p.note) + '</p>' : '') +
      (btns ? '<div class="pbtns">' + btns + '</div>' : '') + '</article>';
  }

  function groupGrid(cat, reveal){
    var g = G[cat] || {};
    var items = arr(PR.manual).filter(function(p){ return (p.category || 'own') === cat; })
      .concat(autoProjects.filter(function(p){ return p.category === cat; }));
    var html = items.map(function(p){ return tileHTML(p, g.tag || '', reveal); }).join('');
    if (!html){
      html = '<article class="card proj' + (reveal ? ' rv' : '') + '"><div class="proj-top"><span class="tag">' + esc(g.tag || '') + '</span></div><h3>Coming soon</h3><p class="muted">' + esc(g.empty || '') + '</p></article>';
    }
    return {html: '<div class="grid">' + html + '</div>', count: items.length};
  }

  function renderProjects(reveal){
    var host = document.getElementById('projectsBody');
    if (!host) return;
    var col = groupGrid('college', reveal), vibe = groupGrid('vibe', reveal), own = groupGrid('own', reveal);
    var pg = G.personal || {}, gc = G.college || {}, gv = G.vibe || {}, go = G.own || {};
    host.innerHTML =
      '<h3 class="pgroup' + (reveal ? ' rv' : '') + '">' + esc(gc.title || 'College Projects') + '</h3>' + col.html +
      '<h3 class="pgroup' + (reveal ? ' rv' : '') + '">' + esc(pg.title || 'Personal Projects') + '</h3>' +
      '<h4 class="psub' + (reveal ? ' rv' : '') + '">' + esc(gv.title || 'Vibe Coded Projects') + (gv.sub ? ' <span>' + esc(gv.sub) + '</span>' : '') + '</h4>' + vibe.html +
      '<h4 class="psub' + (reveal ? ' rv' : '') + '">' + esc(go.title || 'Own Coding Projects') + (go.sub ? ' <span>' + esc(go.sub) + '</span>' : '') + '</h4>' + own.html +
      (/[?&]check\b/.test(location.search) && autoDone && failedRepos.length
        ? '<p class="pcheck">These repos could not be turned into tiles: ' + esc(failedRepos.join('; ')) + '</p>' : '');
    var total = col.count + vibe.count + own.count;
    var stat = document.getElementById('statProjects');
    if (stat) stat.textContent = total;
    bindTilt(host);
    if (reveal) watchReveal(host);
  }

  renderProjects(true);   // manual tiles show immediately
  var repos = arr(PR.repos);
  if (repos.length && ghUser){
    Promise.all(repos.map(loadRepo)).then(function(list){
      autoProjects = list.filter(Boolean);
      autoDone = true;
      if (failedRepos.length && window.console) console.warn('Portfolio: could not build tiles for', failedRepos);
      renderProjects(false);
    });
  } else {
    autoDone = true;
  }

  /* ---------- theme ---------- */
  try { var saved = localStorage.getItem('pf-theme'); if (saved && !root.getAttribute('data-theme')) root.setAttribute('data-theme', saved); } catch (e) {}
  function isDark(){ return root.getAttribute('data-theme') === 'dark'; }
  var tt = document.getElementById('themeToggle');
  if (tt) tt.addEventListener('click', function(){
    var next = isDark() ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem('pf-theme', next); } catch (e) {}
  });

  /* ---------- menu and smooth scroll ---------- */
  var nav = document.getElementById('nav'), burger = document.getElementById('burger');
  function closeMenu(){ if (!nav) return; nav.classList.remove('open'); body.classList.remove('lock'); if (burger) burger.setAttribute('aria-expanded', 'false'); }
  if (burger) burger.addEventListener('click', function(){
    var open = nav.classList.toggle('open');
    body.classList.toggle('lock', open);
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  document.addEventListener('keydown', function(e){ if (e.key === 'Escape') closeMenu(); });

  document.querySelectorAll('a[href^="#"]').forEach(function(a){
    a.addEventListener('click', function(e){
      var id = a.getAttribute('href').slice(1);
      var el = id && document.getElementById(id);
      if (!el) return;
      e.preventDefault();
      closeMenu();
      el.scrollIntoView({behavior: 'smooth', block: 'start'});
    });
  });

  /* ---------- active menu link + reveal on scroll ---------- */
  var links = document.querySelectorAll('.links a'), byId = {};
  links.forEach(function(a){ byId[a.getAttribute('href').slice(1)] = a; });
  if ('IntersectionObserver' in window){
    var spy = new IntersectionObserver(function(entries){
      entries.forEach(function(en){
        if (!en.isIntersecting) return;
        links.forEach(function(l){ l.classList.remove('active'); });
        if (byId[en.target.id]) byId[en.target.id].classList.add('active');
      });
    }, {rootMargin: '-45% 0px -50% 0px'});
    document.querySelectorAll('section[id]').forEach(function(s){ spy.observe(s); });
  }
  watchReveal(document);

  var up = document.getElementById('totop');
  function onScroll(){
    if (up) up.classList.toggle('show', window.scrollY > 600);
    if (nav) nav.classList.toggle('scrolled', window.scrollY > 10);
  }
  window.addEventListener('scroll', onScroll, {passive: true});
  onScroll();

  /* ---------- button ripple and card tilt ---------- */
  document.addEventListener('click', function(e){
    var b = e.target.closest ? e.target.closest('.btn') : null;
    if (!b) return;
    var r = b.getBoundingClientRect(), s = document.createElement('span');
    s.className = 'ripple';
    s.style.left = (e.clientX - r.left) + 'px';
    s.style.top = (e.clientY - r.top) + 'px';
    b.appendChild(s);
    setTimeout(function(){ s.remove(); }, 650);
  });
  bindTilt(document);

  /* ---------- contact form ---------- */
  var form = document.getElementById('cform');
  if (form) form.addEventListener('submit', function(e){
    e.preventDefault();
    var n = form.elements.name.value.trim(), m = form.elements.message.value.trim();
    window.location.href = 'mailto:' + form.getAttribute('data-to') +
      '?subject=' + encodeURIComponent('Hello from ' + (n || 'your portfolio')) +
      '&body=' + encodeURIComponent(m + (n ? '\n\n- ' + n : ''));
  });

  /* ---------- problems solved menu (opens/closes; numbers are refreshed live below) ---------- */
  (function(){
    var btn = document.getElementById('solvedBtn'), menu = document.getElementById('solvedMenu'), total = document.getElementById('solvedTotal');
    if (!btn || !menu) return;
    var rows = Array.prototype.slice.call(menu.querySelectorAll('.solved-row')), sum = 0;
    rows.forEach(function(r){
      var n = parseInt(r.getAttribute('data-count'), 10) || 0;
      sum += n; r.querySelector('b').textContent = n;
    });
    if (total) total.textContent = sum;
    function setOpen(o){ menu.hidden = !o; btn.setAttribute('aria-expanded', o ? 'true' : 'false'); }
    btn.addEventListener('click', function(e){
      e.stopPropagation();
      if (rows.length === 1){ window.open(rows[0].href, '_blank', 'noopener'); return; }
      setOpen(menu.hidden);
    });
    document.addEventListener('click', function(e){ if (!menu.hidden && !menu.contains(e.target)) setOpen(false); });
    document.addEventListener('keydown', function(e){ if (e.key === 'Escape') setOpen(false); });
  })();

  /* ---------- live problems-solved refresh ----------
     1) the page first shows the numbers from js/stats.js (saved by the GitHub Action)
     2) it then pulls the newest saved copy straight from GitHub (js/stats.js), no redeploy needed, and only uses it if it is newer
     3) it then asks LeetCode / GeeksforGeeks directly and shows the real current number
     If any step fails, the numbers already on screen simply stay. */
  (function(){
    if (!solved.length || !window.fetch) return;

    function num(v){ var n = Number(v); if (!isFinite(n) || Math.floor(n) !== n || n < 0) throw new Error('bad number'); return n; }
    function getJSON(url, ms){
      var ctl = window.AbortController ? new AbortController() : null;
      var timer = setTimeout(function(){ if (ctl) ctl.abort(); }, ms || 8000);
      return fetch(url, { cache: 'no-store', signal: ctl ? ctl.signal : undefined }).then(function(r){
        clearTimeout(timer);
        if (!r.ok) throw new Error('HTTP ' + r.status);
        return r.json();
      }, function(e){ clearTimeout(timer); throw e; });
    }
    function fetchText(url, ms){
      var ctl = window.AbortController ? new AbortController() : null;
      var timer = setTimeout(function(){ if (ctl) ctl.abort(); }, ms || 8000);
      return fetch(url, { cache: 'no-store', signal: ctl ? ctl.signal : undefined }).then(function(r){
        clearTimeout(timer);
        if (!r.ok) throw new Error('HTTP ' + r.status);
        return r.text();
      }, function(e){ clearTimeout(timer); throw e; });
    }
    function firstOf(tries){ return tries.reduce(function(p, fn){ return p.catch(fn); }, Promise.reject()); }

    var providers = {
      leetcode: function(u){ return firstOf([
        function(){ return getJSON('https://leetcode-api-faisalshohag.vercel.app/' + u).then(function(j){ return num(j.totalSolved); }); },
        function(){ return getJSON('https://alfa-leetcode-api.onrender.com/' + u + '/solved', 15000).then(function(j){ return num(j.solvedProblem); }); },
        function(){ return getJSON('https://leetcode-stats-api.herokuapp.com/' + u).then(function(j){ return num(j.totalSolved); }); }
      ]); },
      gfg: function(u){ return firstOf([
        function(){ return getJSON('https://authapi.geeksforgeeks.org/api-get/user-profile-info/?handle=' + u).then(function(j){ return num(j.data && j.data.total_problems_solved); }); },
        function(){ return getJSON('https://geeks-for-geeks-api.vercel.app/' + u).then(function(j){ return num(j.info && j.info.totalProblemsSolved); }); }
      ]); }
    };

    var counts = {};
    solved.forEach(function(s){ counts[s.site] = parseInt(s.count, 10) || 0; });

    function paint(){
      var total = 0;
      solved.forEach(function(s){ total += counts[s.site] || 0; });
      Array.prototype.forEach.call(document.querySelectorAll('.solved-row'), function(r){
        var site = r.querySelector('span'), b = r.querySelector('b');
        if (site && b && counts.hasOwnProperty(site.textContent)){ b.textContent = counts[site.textContent]; r.setAttribute('data-count', counts[site.textContent]); }
      });
      Array.prototype.forEach.call(document.querySelectorAll('.ps-list li a'), function(a){
        var site = a.querySelector('span'), b = a.querySelector('b');
        if (site && b && counts.hasOwnProperty(site.textContent)) b.textContent = counts[site.textContent];
      });
      var t = document.getElementById('solvedTotal'); if (t) t.textContent = total;
      var list = document.querySelector('.ps-list'), card = list && list.closest ? list.closest('.card') : null, cnt = card && card.querySelector('.cnt');
      if (cnt) cnt.textContent = total;
    }

    /* step 2: newest copy saved by the GitHub Action (js/stats.js on GitHub; works before the site redeploys).
       It is used only if it is newer than the copy this page loaded, so an old copy can never win. */
    var m = String((D.profile && D.profile.siteUrl) || '').match(/https?:\/\/([^.\/]+)\.github\.io\/([^\/?#]+)/i);
    var snapshot = m ? 'https://raw.githubusercontent.com/' + m[1] + '/' + m[2] + '/main/js/stats.js' : 'js/stats.js';
    var localStamp = String((window.PORTFOLIO_STATS && window.PORTFOLIO_STATS.updated) || '');
    fetchText(snapshot).then(function(txt){
      var j = JSON.parse(txt.slice(txt.indexOf('{'), txt.lastIndexOf('}') + 1));
      if (String(j.updated || '') < localStamp) return;
      var c = j.counts || {}, changed = false;
      solved.forEach(function(s){ var n = parseInt(c[s.site], 10); if (!isNaN(n) && n !== counts[s.site]){ counts[s.site] = n; changed = true; } });
      if (changed) paint();
    }).catch(function(){}).then(function(){
      /* step 3: ask each site directly */
      solved.forEach(function(s){
        var url = String(s.url || ''), fn, u;
        if (/leetcode\.com/i.test(url)){ fn = providers.leetcode; u = (url.match(/leetcode\.com\/(?:u\/)?([^\/?#]+)/i) || [])[1]; }
        else if (/geeksforgeeks\.org/i.test(url)){ fn = providers.gfg; u = (url.match(/geeksforgeeks\.org\/(?:profile|user)\/([^\/?#]+)/i) || [])[1]; }
        if (!fn || !u) return;
        fn(encodeURIComponent(u)).then(function(n){ counts[s.site] = n; paint(); }).catch(function(){});
      });
    });
  })();

  var yr = document.getElementById('yr');
  if (yr) yr.textContent = new Date().getFullYear();
})();
