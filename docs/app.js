/* Virasat Dictionary: single-page app. Vanilla JS; graphs use Cytoscape. */
(function () {
  'use strict';
  var D = window.DATA, V = D.vocab;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function fold(s) { return String(s || '').normalize('NFKD').replace(/[̀-ͯ]/g, '').toLowerCase(); }
  function Cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }

  /* ---------- data indexes ---------- */
  var byId = {}, links = {}, storiesOf = {};
  D.entities.forEach(function (e) { byId[e.id] = e; });
  D.relations.forEach(function (r) {
    var t = V.relation_types[r.type];
    (links[r.from] = links[r.from] || []).push({ other: r.to, label: t.label, r: r, dir: 'out' });
    (links[r.to] = links[r.to] || []).push({ other: r.from, label: t.symmetric ? t.label : t.inverse, r: r, dir: 'in' });
  });
  D.stories.forEach(function (s) { s.characters.forEach(function (c) { (storiesOf[c] = storiesOf[c] || []).push(s); }); });
  var storyById = {}; D.stories.forEach(function (s) { storyById[s.id] = s; });
  var TEXTS = V.texts, CATC = { deity: '#c0501a', avatar: '#b8761a', sage: '#1f7a72', human: '#3f5bb0', vanara: '#5f8a2c', rakshasa: '#a3324a', bird: '#7b5aa6', tribal: '#8d7a2e', place: '#7a7a7a', term: '#b08224', king: '#3f5bb0', queen: '#3f5bb0', scholar: '#1f7a72', poet: '#1f7a72', writer: '#1f7a72', asura: '#a3324a', work: '#7b5aa6' };
  var isTerm = function (e) { return e.category === 'term'; };
  var catColor = function (e) { return CATC[e.category] || '#888'; };
  var isHist = function (e) { return (e.texts || []).indexOf('history') >= 0; };
  var people = D.entities.filter(function (e) { return !isTerm(e) && !isHist(e); });
  var hist = D.entities.filter(isHist);
  var terms = D.entities.filter(isTerm);

  // style of each term (Nagara, Dravida, Orissan, Karnata, General) found by following used_in / type_of / part_of edges
  var termStyle = {};
  (function () {
    var up = { used_in: 1, type_of: 1, part_of: 1, equivalent_to: 1 };
    terms.forEach(function (t) {
      var tags = t.tags || [];
      if (tags.indexOf('orissan') >= 0) return termStyle[t.id] = 'Orissan';
      if (tags.indexOf('karnata') >= 0) return termStyle[t.id] = 'Karnata';
      var seen = {}, queue = [[t.id, 0]], found = 'General';
      while (queue.length) {
        var cur = queue.shift(), id = cur[0], d = cur[1];
        if (id === 'nagara') { found = 'Nagara'; break; }
        if (id === 'dravida') { found = 'Dravida'; break; }
        if (id === 'vesara') { found = 'Vesara'; break; }
        if (d >= 3 || seen[id]) continue; seen[id] = 1;
        (links[id] || []).forEach(function (l) { if (l.dir === 'out' && up[l.r.type]) queue.push([l.other, d + 1]); });
      }
      termStyle[t.id] = found;
    });
  })();
  var STYLES = ['Nagara', 'Dravida', 'Vesara', 'Orissan', 'Karnata', 'General'];

  function checkedBooks(e) {
    var s = {}; (e.attestations || []).forEach(function (a) { var src = D.sources[a.source]; if (src && src.local) s[a.source] = 1; });
    return Object.keys(s).length;
  }
  function srcTitle(id) { var s = D.sources[id]; return s ? s.title : id; }
  function yearLabel(y) { return y < 0 ? (-y) + ' BCE' : y + ' CE'; }
  function enames(e) { return [e.name].concat(e.aliases || []); }

  /* ---------- small renderers ---------- */
  function chip(e, extra) {
    return '<a class="chip" href="#/e/' + e.id + '" style="--c:' + catColor(e) + '"><span class="dot"></span>' + esc(e.name) + (extra || '') + '</a>';
  }
  function catBadge(e) { return '<span class="badge cat" style="--c:' + catColor(e) + '">' + esc(isTerm(e) && termStyle[e.id] !== 'General' ? termStyle[e.id] + ' term' : e.category) + '</span>'; }
  function verBadge(e) {
    var n = checkedBooks(e);
    return n >= 2 ? '<span class="badge ok">✓ checked in ' + n + ' books</span>' : n === 1 ? '<span class="badge ok">✓ checked in a book</span>' : '<span class="badge warn">draft</span>';
  }
  function textBadges(e) { return (e.texts || []).map(function (t) { return '<span class="badge plain">' + esc(TEXTS[t] || t) + '</span>'; }).join(' '); }
  function entityCard(e) {
    return '<a class="card" href="#/e/' + e.id + '"><div class="chips">' + catBadge(e) + textBadges(e) + '</div><h3>' + esc(e.name) + '</h3><p>' + esc(e.summary) + '</p></a>';
  }
  function storyCard(s) {
    var who = s.characters.slice(0, 4).map(function (c) { return byId[c] ? '<span class="chip" style="--c:' + catColor(byId[c]) + '"><span class="dot"></span>' + esc(byId[c].name) + '</span>' : ''; }).join('');
    return '<a class="card story" href="#/story/' + s.id + '"><div class="eyebrow">' + esc(s.kanda || '') + '</div><h3>' + esc(s.title) + '</h3><p>' + esc(s.summary) + '</p><div class="chips">' + who + (s.characters.length > 4 ? '<span class="chip">+' + (s.characters.length - 4) + '</span>' : '') + '</div></a>';
  }
  function setTitle(t) { document.title = (t ? t + ' · ' : '') + 'Virasat Dictionary'; }
  function view(html) { var v = $('#view'); v.innerHTML = html; return v; }
  function seedOfDay() { var d = new Date(); return d.getFullYear() * 400 + d.getMonth() * 31 + d.getDate(); }
  var graphs = [];
  function killGraphs() { graphs.forEach(function (g) { try { g.destroy(); } catch (e) { } }); graphs = []; }
  var css = function (n) { return getComputedStyle(document.documentElement).getPropertyValue(n).trim(); };

  /* ---------- HOME ---------- */
  function heroArt() {
    return '<svg class="art" viewBox="0 0 300 420" aria-hidden="true"><g fill="none" stroke="var(--accent)" stroke-width="2" stroke-linejoin="round" opacity=".55">' +
      '<path d="M150 20 L158 40 L142 40 Z"/><ellipse cx="150" cy="56" rx="20" ry="7"/><path d="M118 66 C126 120 140 150 150 160 C160 150 174 120 182 66 Z"/>' +
      '<path d="M96 110 C110 190 138 230 150 240 C162 230 190 190 204 110"/><path d="M70 190 C84 290 128 330 150 340 C172 330 216 290 230 190"/><rect x="50" y="330" width="200" height="22"/><rect x="36" y="352" width="228" height="24"/><rect x="24" y="376" width="252" height="26"/></g>' +
      '<g fill="var(--accent)" opacity=".16"><path d="M118 66 C126 120 140 150 150 160 C160 150 174 120 182 66 Z"/><rect x="50" y="330" width="200" height="22"/><rect x="24" y="376" width="252" height="26"/></g></svg>';
  }
  function vHome() {
    setTitle('');
    var tod = terms[seedOfDay() % terms.length];
    var randStory = D.stories[Math.floor(Math.random() * D.stories.length)];
    var epic = people.filter(function (e) { return e.category !== 'place'; }).length;
    var h = '<section class="hero">' + heroArt() +
      '<div class="eyebrow">Heritage, with its sources</div><h1>Virasat Dictionary</h1>' +
      '<p class="lead">Who the characters of the Ramayan and Mahabharat are, how they are connected, the stories they live in, and the vocabulary of the Indian temple. Every fact names its source, and nothing here is later than 1300 CE.</p>' +
      '<div class="searchbox" id="heroSearch" role="button" tabindex="0">🔍 <span>Search “Hanuman”, “shikhara”, “chakravyuha”…</span> <kbd>/</kbd></div></section>';
    h += '<div class="tiles">' +
      tile('#/people', epic, 'Characters', 'Epic people, gods and creatures') +
      tile('#/stories', D.stories.length, 'Stories', 'Episodes, with where retellings differ') +
      tile('#/terms', terms.length, 'Temple terms', 'Nagara, Dravida, Orissan, Karnata') +
      tile('#/history', hist.length, 'History', 'Kings, writers and works, to 1300 CE') +
      tile('#/explore', D.relations.length, 'Relationships', 'Explore the whole web') + '</div>';
    h += '<div class="split"><div class="panel" id="storyPanel">' + storyPanel(randStory) + '</div>' +
      '<div class="panel"><div class="eyebrow">Term of the day</div><h2 style="margin-top:0">' + esc(tod.name) + '</h2>' +
      '<div class="chips" style="margin-bottom:10px">' + catBadge(tod) + '</div><p>' + esc(tod.summary) + '</p><a class="btn" href="#/e/' + tod.id + '">Read the entry →</a></div></div>';
    h += '<h2>Ways in</h2><div class="grid">' +
      way('#/temple', '🛕', 'Take apart a temple', 'Click any part of a Nagara or Dravida temple, or a floor plan, to read what it is called.') +
      way('#/explore', '🕸', 'Explore the network', 'Drag and zoom the web of families, allies and enemies. Filter by relationship.') +
      way('#/timeline', '⏳', 'See the timeline', 'Every temple term placed at its earliest dated evidence, from the 1st century BCE to 1300 CE.') +
      way('#/tree/ram', '🌳', 'Follow a family tree', 'Start with Ram, Bhishm or any character with parents and children.') + '</div>';
    var v = view(h);
    $('#heroSearch', v).addEventListener('click', openSearch);
    $('#heroSearch', v).addEventListener('keydown', function (e) { if (e.key === 'Enter') openSearch(); });
    function wireShuffle() { $('#shuffle').addEventListener('click', function () { $('#storyPanel').innerHTML = storyPanel(D.stories[Math.floor(Math.random() * D.stories.length)]); wireShuffle(); }); }
    wireShuffle();
  }
  function tile(href, n, l, d) { return '<a class="tile" href="' + href + '"><div class="n">' + n + '</div><div class="l">' + l + '</div><div class="d">' + d + '</div></a>'; }
  function way(href, icon, t, d) { return '<a class="card" href="' + href + '"><div style="font-size:1.8rem">' + icon + '</div><h3>' + t + '</h3><p>' + d + '</p></a>'; }
  function storyPanel(s) {
    return '<div class="eyebrow">A story from the epics <button class="btn ghost" id="shuffle" style="padding:2px 10px;margin-left:8px">↻ Another</button></div><h2 style="margin-top:0">' + esc(s.title) + '</h2><p>' + esc(s.summary) + '</p>' +
      '<div class="chips" style="margin-bottom:12px">' + s.characters.slice(0, 6).filter(function (c) { return byId[c]; }).map(function (c) { return chip(byId[c]); }).join('') + '</div><a class="btn primary" href="#/story/' + s.id + '">Read the story</a>';
  }

  /* ---------- LIST PAGES ---------- */
  function vPeople() {
    setTitle('Characters');
    var st = { q: '', text: '', cat: '' };
    var cats = {}; people.forEach(function (e) { cats[e.category] = (cats[e.category] || 0) + 1; });
    var h = '<h1>Characters</h1><p class="lead">Gods, sages, kings, rakshasas and animals of the two epics, with their relationships.</p><div class="filters">' +
      '<input class="field" id="q" type="search" placeholder="Filter by name…" aria-label="Filter by name">' +
      '<div class="grp"><span class="lab">Epic</span><button class="chip on" data-f="text" data-v="">All</button>' + ['ramayan', 'mahabharat'].map(function (t) { return '<button class="chip" data-f="text" data-v="' + t + '">' + TEXTS[t] + '</button>'; }).join('') + '</div>' +
      '<div class="grp"><span class="lab">Kind</span><button class="chip on" data-f="cat" data-v="">All</button>' + Object.keys(cats).sort().map(function (c) { return '<button class="chip" data-f="cat" data-v="' + c + '"><span class="dot" style="--c:' + (CATC[c] || '#888') + '"></span>' + Cap(c) + '</button>'; }).join('') + '</div>' +
      '<span class="count" id="cnt"></span></div><div class="grid" id="grid"></div>';
    var v = view(h);
    function draw() {
      var q = fold(st.q), rows = people.filter(function (e) {
        if (st.text && (e.texts || []).indexOf(st.text) < 0) return false;
        if (st.cat && e.category !== st.cat) return false;
        return !q || enames(e).some(function (n) { return fold(n).indexOf(q) >= 0; });
      }).sort(function (a, b) { return a.name.localeCompare(b.name); });
      $('#grid').innerHTML = rows.map(entityCard).join('') || '<div class="empty">No match.</div>';
      $('#cnt').textContent = rows.length + ' shown';
    }
    wireFilters(v, st, draw); draw();
  }
  function vTerms() {
    setTitle('Temple terms');
    var st = { q: '', style: '' };
    var h = '<h1>Temple terms</h1><p class="lead">The vocabulary of the Indian temple: plan, tower, pavilions, bases and mouldings. Each term shows the earliest dated evidence we found, all within the 1300 CE limit. <a href="#/temple">Open the interactive diagram →</a></p><div class="filters">' +
      '<input class="field" id="q" type="search" placeholder="Filter terms…" aria-label="Filter terms">' +
      '<div class="grp"><span class="lab">Style</span><button class="chip on" data-f="style" data-v="">All</button>' + STYLES.map(function (s) { return '<button class="chip" data-f="style" data-v="' + s + '">' + s + '</button>'; }).join('') + '</div><span class="count" id="cnt"></span></div><div class="grid" id="grid"></div>';
    var v = view(h);
    function draw() {
      var q = fold(st.q), rows = terms.filter(function (e) {
        if (st.style && termStyle[e.id] !== st.style) return false;
        return !q || enames(e).some(function (n) { return fold(n).indexOf(q) >= 0; }) || fold(e.summary).indexOf(q) >= 0;
      }).sort(function (a, b) { return a.name.localeCompare(b.name); });
      $('#grid').innerHTML = rows.map(entityCard).join('') || '<div class="empty">No match.</div>';
      $('#cnt').textContent = rows.length + ' shown';
    }
    wireFilters(v, st, draw); draw();
  }
  function wireFilters(v, st, draw) {
    $('#q', v).addEventListener('input', function (e) { st.q = e.target.value; draw(); });
    $$('[data-f]', v).forEach(function (b) {
      b.addEventListener('click', function () {
        $$('[data-f="' + b.dataset.f + '"]', v).forEach(function (x) { x.classList.remove('on'); }); b.classList.add('on');
        st[b.dataset.f] = b.dataset.v; draw();
      });
    });
  }
  function vStories() {
    setTitle('Stories');
    var st = { q: '', text: '', who: '' };
    var epics = { ramayan: 'Ramayan', mahabharat: 'Mahabharat' };
    function epicOf(s) { var t = s.characters.map(function (c) { return byId[c]; }).filter(Boolean); var m = t.filter(function (e) { return (e.texts || []).indexOf('mahabharat') >= 0 && (e.texts || []).indexOf('ramayan') < 0; }).length, r = t.filter(function (e) { return (e.texts || []).indexOf('ramayan') >= 0 && (e.texts || []).indexOf('mahabharat') < 0; }).length; return m > r ? 'mahabharat' : 'ramayan'; }
    D.stories.forEach(function (s) { s._epic = epicOf(s); });
    var h = '<h1>Stories</h1><p class="lead">Episodes from the epics, each checked in the texts it cites. Open one to see who is in it and where the retellings differ.</p><div class="filters"><input class="field" id="q" type="search" placeholder="Search stories…" aria-label="Search stories">' +
      '<div class="grp"><span class="lab">Epic</span><button class="chip on" data-f="text" data-v="">All</button>' + Object.keys(epics).map(function (t) { return '<button class="chip" data-f="text" data-v="' + t + '">' + epics[t] + '</button>'; }).join('') + '</div><span class="count" id="cnt"></span></div><div class="grid" id="grid"></div>';
    var v = view(h);
    function draw() {
      var q = fold(st.q), rows = D.stories.filter(function (s) {
        if (st.text && s._epic !== st.text) return false;
        return !q || fold(s.title + ' ' + s.summary + ' ' + s.characters.map(function (c) { return byId[c] ? byId[c].name : ''; }).join(' ')).indexOf(q) >= 0;
      });
      $('#grid').innerHTML = rows.map(storyCard).join('') || '<div class="empty">No match.</div>'; $('#cnt').textContent = rows.length + ' shown';
    }
    wireFilters(v, st, draw); draw();
  }
  function vStory(id) {
    var s = storyById[id]; if (!s) return vNotFound();
    setTitle(s.title);
    var chars = s.characters.filter(function (c) { return byId[c]; }).map(function (c) { return chip(byId[c]); }).join('');
    var related = D.stories.filter(function (o) { return o.id !== s.id && o.characters.some(function (c) { return s.characters.indexOf(c) >= 0; }); })
      .sort(function (a, b) { return overlap(b, s) - overlap(a, s); }).slice(0, 4);
    function overlap(a, b) { return a.characters.filter(function (c) { return b.characters.indexOf(c) >= 0; }).length; }
    var h = '<div class="crumbs"><a href="#/stories">Stories</a> › ' + esc(s.kanda || '') + '</div><article class="reader"><h1>' + esc(s.title) + '</h1>' +
      '<div class="chips" style="margin-bottom:16px">' + (s.checked_in ? '<span class="badge ok">✓ checked in ' + (uniq(s.checked_in.map(function (k) { return k.source; })).length) + ' source(s)</span>' : '<span class="badge warn">not yet checked</span>') + '<span class="badge plain">' + esc(s.kanda || '') + '</span></div>' +
      '<p class="body">' + esc(s.summary) + '</p><h3>In this story</h3><div class="chips" style="margin-bottom:14px">' + chars + '</div>';
    if (s.note) h += '<div class="callout">' + esc(s.note) + '</div>';
    if (s.variants && s.variants.length) h += '<h3>Where the retellings differ</h3>' + s.variants.map(function (x) { return '<div class="variant"><b>' + esc(srcTitle(x.source)) + ':</b> ' + esc(x.note) + '</div>'; }).join('');
    if (s.checked_in) h += '<h3>Where this is checked</h3><ul class="srcs">' + s.checked_in.map(function (k) { return '<li><span class="ck">✓</span> ' + esc(srcTitle(k.source)) + ', ' + esc(k.location) + '</li>'; }).join('') + '</ul>';
    h += '</article>';
    if (related.length) h += '<h2>Related stories</h2><div class="grid">' + related.map(storyCard).join('') + '</div>';
    view(h);
  }
  function uniq(a) { return a.filter(function (x, i) { return a.indexOf(x) === i; }); }

  /* ---------- ENTRY ---------- */
  function vEntry(id) {
    var e = byId[id]; if (!e) return vNotFound();
    setTitle(e.name);
    var groups = {}; (links[id] || []).forEach(function (l) { (groups[l.label] = groups[l.label] || []).push(l); });
    var order = Object.keys(groups).sort();
    var rels = order.map(function (lab) {
      return '<div class="rel"><div class="lab">' + esc(Cap(lab)) + '</div><div class="chips">' + groups[lab].map(function (l) {
        var o = byId[l.other], tip = srcTitle(l.r.source) + ', ' + l.r.location + (l.r.note ? ' — ' + l.r.note : '');
        return '<a class="chip" href="#/e/' + o.id + '" title="' + esc(tip) + '" style="--c:' + catColor(o) + '"><span class="dot"></span>' + esc(o.name) + (l.r.checked_in ? '<span class="tick">✓</span>' : '') + (l.r.variant ? '<span class="tick" style="color:var(--warn)"> variant</span>' : '') + '</a>';
      }).join('') + '</div></div>';
    }).join('') || '<p class="empty">No relationships recorded yet.</p>';
    var hasFamily = (links[id] || []).some(function (l) { return l.r.type === 'parent_of'; });
    var st = (storiesOf[id] || []);
    var h = '<div class="crumbs"><a href="#/' + (isTerm(e) ? 'terms' : 'people') + '">' + (isTerm(e) ? 'Temple terms' : 'Characters') + '</a> › ' + esc(e.name) + '</div><article class="entry">' +
      '<div class="entry-head">' + catBadge(e) + textBadges(e) + verBadge(e) + '</div><h1>' + esc(e.name) + '</h1>' +
      (e.aliases && e.aliases.length ? '<div class="aka">Also known as: ' + esc(e.aliases.join(', ')) + '</div>' : '') +
      '<p class="lede">' + esc(e.summary) + '</p>';
    if (e.period) h += '<div class="callout ok"><b>' + (e.category === 'work' ? 'Composed' : 'Active') + ': ' + periodLabel(e) + '.</b> Dates are as given in the source; where it names only a century, the whole century is shown. <a href="#/timeline">See the timeline</a></div>';
    if (e.attested) h += '<div class="callout ok"><b>Earliest dated evidence: by ' + yearLabel(e.attested.by) + '.</b> ' + esc(e.attested.evidence) + '. <a href="#/timeline">See the timeline</a></div>';
    if (e.status === 'partly_reviewed') h += '<div class="callout"><b>Partly checked.</b> Still unchecked: ' + esc(e.todo || '') + '</div>';
    if (e.status === 'draft') h += '<div class="callout">Draft entry: not yet checked against a book.</div>';
    h += '<div class="chips" style="margin:14px 0">' + (hasFamily ? '<a class="btn" href="#/tree/' + id + '">🌳 Family tree</a>' : '') + '<a class="btn" href="#/explore/all/' + id + '">🕸 Open in the network</a>' + (isTerm(e) ? '<a class="btn" href="#/temple">🛕 Temple diagram</a>' : '') + '</div>';
    h += '<h2>Connections</h2><div class="graphbox" id="ego" aria-label="Graph of connections"></div><div style="margin-top:8px">' + rels + '</div>';
    if (e.variants && e.variants.length) h += '<h2>Where retellings differ</h2>' + e.variants.map(function (x) { return '<div class="variant"><b>' + esc(srcTitle(x.source)) + ':</b> ' + esc(x.note) + '</div>'; }).join('');
    if (st.length) h += '<h2>Stories</h2>' + st.map(function (s) { return '<a class="story-card-mini" href="#/story/' + s.id + '"><b>' + esc(s.title) + '</b><span>' + esc(s.summary.slice(0, 150)) + (s.summary.length > 150 ? '…' : '') + '</span></a>'; }).join('');
    h += '<h2>Where this comes from</h2><ul class="srcs">' + (e.attestations || []).map(function (a) { var loc = D.sources[a.source] && D.sources[a.source].local; return '<li>' + (loc ? '<span class="ck">✓</span> ' : '') + esc(srcTitle(a.source)) + ', ' + esc(a.location) + '</li>'; }).join('') + '</ul></article>';
    view(h); drawEgo(id);
  }
  var FAM = { parent_of: 1, spouse_of: 1, sibling_of: 1, avatar_of: 1, part_of: 1, type_of: 1, reborn_as: 1 };
  function drawEgo(id) {
    if (typeof cytoscape === 'undefined') { $('#ego').innerHTML = '<p class="empty">The graph needs an internet connection to load its drawing library.</p>'; return; }
    var nodes = {}, edges = []; nodes[id] = 1;
    (links[id] || []).forEach(function (l) { nodes[l.other] = 1; });
    D.relations.forEach(function (r) { if (nodes[r.from] && nodes[r.to] && (r.from === id || r.to === id)) edges.push({ data: { id: r.from + r.type + r.to, source: r.from, target: r.to, label: V.relation_types[r.type].label, fam: FAM[r.type] ? 1 : 0 } }); });
    var crowded = Object.keys(nodes).length > 12;
    var cy = cytoscape({
      container: $('#ego'),
      elements: Object.keys(nodes).map(function (n) { return { data: { id: n, label: byId[n].name, color: catColor(byId[n]), focus: n === id ? 1 : 0 } }; }).concat(edges),
      style: baseStyle(crowded),
      layout: { name: 'concentric', animate: false, padding: 36, minNodeSpacing: 46, concentric: function (n) { return n.data('focus') ? 2 : 1; }, levelWidth: function () { return 1; } }
    });
    graphs.push(cy);
    cy.on('tap', 'node', function (ev) { if (ev.target.id() !== id) location.hash = '#/e/' + ev.target.id(); });
    hoverCursor(cy);
  }
  function baseStyle(hideEdgeLabels) {
    var ink = css('--ink'), muted = css('--muted'), panel = css('--surface');
    return [
      { selector: 'node', style: { label: 'data(label)', 'font-size': 11, color: ink, 'text-valign': 'bottom', 'text-margin-y': 5, 'background-color': 'data(color)', width: 18, height: 18, 'border-width': 2, 'border-color': panel, 'text-wrap': 'wrap', 'text-max-width': 90 } },
      { selector: 'node[focus = 1]', style: { width: 32, height: 32, 'font-weight': 'bold', 'border-color': css('--accent'), 'border-width': 4 } },
      { selector: 'edge', style: { width: 1.5, 'line-color': muted, 'curve-style': 'bezier', 'target-arrow-shape': 'triangle', 'target-arrow-color': muted, 'line-style': 'dashed', opacity: .75, label: hideEdgeLabels ? '' : 'data(label)', 'font-size': 8, color: muted, 'text-background-color': panel, 'text-background-opacity': 1, 'text-rotation': 'autorotate' } },
      { selector: 'edge[fam = 1]', style: { 'line-style': 'solid', opacity: 1 } },
      { selector: '.dim', style: { opacity: .12 } },
      { selector: '.hl', style: { 'border-color': css('--accent'), 'border-width': 4, 'line-color': css('--accent'), 'target-arrow-color': css('--accent'), opacity: 1 } }
    ];
  }
  function hoverCursor(cy) {
    cy.on('mouseover', 'node', function () { cy.container().style.cursor = 'pointer'; });
    cy.on('mouseout', 'node', function () { cy.container().style.cursor = 'default'; });
  }

  /* ---------- EXPLORER ---------- */
  function vExplore(set, focus) {
    setTitle('Explore'); set = set || 'ramayan';
    var sets = { ramayan: 'Ramayan', mahabharat: 'Mahabharat', temple: 'Temple terms', history: 'History', all: 'Everything' };
    var types = Object.keys(V.relation_types), activeTypes = {}; types.forEach(function (t) { activeTypes[t] = true; });
    var h = '<h1>Explore the network</h1><p class="lead">Every character, god and term is a dot; every recorded relationship a line. Drag to move, scroll to zoom, click a dot to read about it, double-click to open it.</p>' +
      '<div class="tabs">' + Object.keys(sets).map(function (k) { return '<a class="btn' + (k === set ? ' on' : '') + '" href="#/explore/' + k + '">' + sets[k] + '</a>'; }).join('') + '</div>' +
      '<div class="explorer"><div><div class="graphbox tall" id="net"></div><div class="legend" id="legend"></div></div><div class="side">' +
      '<div class="panel"><input class="field" id="nq" type="search" placeholder="Find and focus a name…" style="width:100%;min-width:0" aria-label="Find a name"><ul id="nres" style="list-style:none;padding:0;margin:8px 0 0"></ul></div>' +
      '<div class="panel" id="info"><div class="eyebrow">Selected</div><p class="empty" style="padding:0">Click a dot to see its summary.</p></div>' +
      '<div class="panel"><div class="eyebrow">Relationships shown</div><div class="chips" id="rt"></div></div></div></div>';
    var v = view(h);
    if (typeof cytoscape === 'undefined') { $('#net').innerHTML = '<p class="empty">The graph needs an internet connection to load its drawing library.</p>'; return; }
    var inSet = function (e) { return set === 'all' || (set === 'temple' ? isTerm(e) : (e.texts || []).indexOf(set) >= 0); };
    var members = D.entities.filter(inSet), mid = {}; members.forEach(function (e) { mid[e.id] = 1; });
    var usedTypes = {}; D.relations.forEach(function (r) { if (mid[r.from] && mid[r.to]) usedTypes[r.type] = 1; });
    $('#rt').innerHTML = types.filter(function (t) { return usedTypes[t]; }).map(function (t) { return '<button class="chip on" data-t="' + t + '">' + esc(V.relation_types[t].label) + '</button>'; }).join('');
    var cats = {}; members.forEach(function (e) { cats[e.category] = 1; });
    $('#legend').innerHTML = Object.keys(cats).sort().map(function (c) { return '<span><i style="--c:' + (CATC[c] || '#888') + '"></i>' + Cap(c) + '</span>'; }).join('');
    var deg = {}; D.relations.forEach(function (r) { if (mid[r.from] && mid[r.to]) { deg[r.from] = (deg[r.from] || 0) + 1; deg[r.to] = (deg[r.to] || 0) + 1; } });
    var els = members.map(function (e) { return { data: { id: e.id, label: e.name, color: catColor(e), size: 14 + Math.min(26, (deg[e.id] || 0) * 2.2) } }; });
    D.relations.forEach(function (r) { if (mid[r.from] && mid[r.to]) els.push({ data: { id: 'e' + r.from + r.type + r.to, source: r.from, target: r.to, rtype: r.type, label: V.relation_types[r.type].label, fam: FAM[r.type] ? 1 : 0 } }); });
    var cy = cytoscape({ container: $('#net'), elements: els, minZoom: .2, maxZoom: 3, wheelSensitivity: .25,
      style: baseStyle(true).concat([{ selector: 'node', style: { width: 'data(size)', height: 'data(size)', 'font-size': 10 } }]),
      layout: { name: 'cose', animate: false, randomize: true, nodeRepulsion: 14000, idealEdgeLength: 70, edgeElasticity: 80, gravity: 0.6, numIter: 1200, padding: 24 } });
    graphs.push(cy); hoverCursor(cy);
    function show(id) {
      var e = byId[id]; if (!e) return; cy.elements().removeClass('hl dim');
      var n = cy.getElementById(id), hood = n.closedNeighborhood(); cy.elements().not(hood).addClass('dim'); hood.addClass('hl'); n.select();
      $('#info').innerHTML = '<div class="eyebrow">Selected</div><div class="chips" style="margin-bottom:6px">' + catBadge(e) + '</div><h3>' + esc(e.name) + '</h3><p style="font-size:.93rem">' + esc(e.summary) + '</p><div class="chips"><a class="btn primary" href="#/e/' + id + '">Open entry</a><button class="btn" id="clr">Clear</button></div>';
      $('#clr').addEventListener('click', function () { cy.elements().removeClass('hl dim'); });
      cy.animate({ center: { eles: n }, duration: 300 });
    }
    cy.on('tap', 'node', function (ev) { show(ev.target.id()); });
    cy.on('dbltap', 'node', function (ev) { location.hash = '#/e/' + ev.target.id(); });
    cy.on('tap', function (ev) { if (ev.target === cy) { cy.elements().removeClass('hl dim'); } });
    cy.on('mouseover', 'edge', function (ev) { var d = ev.target.data(); tipShow(ev.originalEvent, byId[d.source].name + ' — ' + d.label + ' — ' + byId[d.target].name); });
    cy.on('mouseout', 'edge', tipHide);
    $$('[data-t]', v).forEach(function (b) { b.addEventListener('click', function () { b.classList.toggle('on'); var on = b.classList.contains('on'); cy.edges('[rtype = "' + b.dataset.t + '"]').style('display', on ? 'element' : 'none'); }); });
    $('#nq', v).addEventListener('input', function (e) {
      var q = fold(e.target.value), res = q.length < 2 ? [] : members.filter(function (m) { return enames(m).some(function (n) { return fold(n).indexOf(q) >= 0; }); }).slice(0, 6);
      $('#nres').innerHTML = res.map(function (m) { return '<li><button class="chip" data-go="' + m.id + '" style="margin:2px 0">' + esc(m.name) + '</button></li>'; }).join('');
      $$('[data-go]', v).forEach(function (b) { b.addEventListener('click', function () { show(b.dataset.go); }); });
    });
    if (focus && mid[focus]) setTimeout(function () { show(focus); }, 60);
  }

  /* ---------- FAMILY TREE ---------- */
  function vTree(id) {
    var e = byId[id]; if (!e) return vNotFound();
    setTitle('Family tree: ' + e.name);
    var up = {}, down = {};
    D.relations.forEach(function (r) { if (r.type === 'parent_of') { (up[r.to] = up[r.to] || []).push(r.from); (down[r.from] = down[r.from] || []).push(r.to); } });
    var nodes = {}, edges = [];
    (function walkUp(x, d) { nodes[x] = 1; if (d >= 3) return; (up[x] || []).forEach(function (p) { edges.push([p, x]); walkUp(p, d + 1); }); })(id, 0);
    (function walkDown(x, d) { nodes[x] = 1; if (d >= 3) return; (down[x] || []).forEach(function (c) { edges.push([x, c]); walkDown(c, d + 1); }); })(id, 0);
    var spouses = (links[id] || []).filter(function (l) { return l.r.type === 'spouse_of'; }).map(function (l) { return chip(byId[l.other]); }).join('');
    var sibs = (links[id] || []).filter(function (l) { return l.r.type === 'sibling_of'; }).map(function (l) { return chip(byId[l.other]); }).join('');
    var h = '<div class="crumbs"><a href="#/e/' + id + '">' + esc(e.name) + '</a> › Family tree</div><h1>Family tree of ' + esc(e.name) + '</h1><p class="lead">Up to three generations above and below, from the parent–child links in the sources. Click a name to centre the tree on that person.</p>' +
      '<div class="graphbox tall" id="tree"></div><div class="split" style="margin-top:14px"><div class="panel"><div class="eyebrow">Spouses</div><div class="chips">' + (spouses || '<span class="empty" style="padding:0">None recorded</span>') + '</div></div><div class="panel"><div class="eyebrow">Brothers and sisters</div><div class="chips">' + (sibs || '<span class="empty" style="padding:0">None recorded</span>') + '</div></div></div>';
    view(h);
    if (typeof cytoscape === 'undefined') { $('#tree').innerHTML = '<p class="empty">The graph needs an internet connection.</p>'; return; }
    var seen = {}, els = Object.keys(nodes).map(function (n) { return { data: { id: n, label: byId[n].name, color: catColor(byId[n]), focus: n === id ? 1 : 0 } }; });
    edges.forEach(function (p) { var k = p.join('>'); if (seen[k]) return; seen[k] = 1; els.push({ data: { id: 'p' + k, source: p[0], target: p[1], fam: 1, label: '' } }); });
    var roots = Object.keys(nodes).filter(function (n) { return !(up[n] || []).some(function (p) { return nodes[p]; }); });
    var cy = cytoscape({ container: $('#tree'), elements: els, style: baseStyle(true).concat([{ selector: 'node', style: { width: 22, height: 22, 'font-size': 12 } }, { selector: 'node[focus = 1]', style: { width: 34, height: 34 } }, { selector: 'edge', style: { 'curve-style': 'taxi', 'taxi-direction': 'downward', 'target-arrow-shape': 'none', width: 2 } }]),
      layout: { name: 'breadthfirst', directed: true, roots: roots, spacingFactor: 1.35, padding: 30, avoidOverlap: true } });
    graphs.push(cy); hoverCursor(cy);
    cy.on('tap', 'node', function (ev) { if (ev.target.id() !== id) location.hash = '#/tree/' + ev.target.id(); });
    cy.on('dbltap', 'node', function (ev) { location.hash = '#/e/' + ev.target.id(); });
  }

  /* ---------- TEMPLE DIAGRAM ---------- */
  function vTemple(kind) {
    setTitle('Temple diagram'); kind = kind || 'nagara';
    var kinds = { nagara: 'Nagara temple', dravida: 'Dravida temple', plan: 'Floor plan' };
    var notes = { nagara: 'A north Indian temple seen from the side: a hall (mandapa), an antechamber (antarala), and the shrine with its curved tower (shikhara).', dravida: 'A south Indian temple: the vimana rises in stepped tiers (talas) of pavilions, with a gateway tower (gopura) beside it.', plan: 'A temple seen from above: sanctum, antechamber, hall and porch on one axis, with the ambulatory around the sanctum, the platform, the enclosure wall and the gate.' };
    var svg = TEMPLE[kind]();
    var present = uniq((svg.match(/data-term="([a-z-]+)"/g) || []).map(function (x) { return x.slice(11, -1); }));
    if (kind === 'nagara') present = present.concat(['vedibandha']);
    present = uniq(present).filter(function (t) { return byId[t]; });
    var h = '<h1>Take a temple apart</h1><p class="lead">Click any part to learn its name and where it comes from. These are schematic teaching drawings, not to scale and not of one monument.</p>' +
      '<div class="tabs">' + Object.keys(kinds).map(function (k) { return '<a class="btn' + (k === kind ? ' on' : '') + '" href="#/temple/' + k + '">' + kinds[k] + '</a>'; }).join('') + '</div>' +
      '<div class="temple-wrap"><div class="diagram">' + svg + '<div class="note">' + notes[kind] + '</div></div>' +
      '<div class="panel termcard" id="tc"><div class="eyebrow">Select a part</div><p class="empty" style="padding:0">Hover and click on the drawing, or choose a term below.</p><div class="partlist" id="parts">' +
      present.map(function (t) { return '<button class="chip" data-t="' + t + '">' + esc(byId[t].name) + '</button>'; }).join('') + '</div></div></div>';
    var v = view(h);
    function pick(id) {
      var e = byId[id]; if (!e) return;
      $$('.hot.sel', v).forEach(function (n) { n.classList.remove('sel'); });
      $$('[data-term="' + id + '"]', v).forEach(function (n) { n.classList.add('sel'); });
      $$('[data-t]', v).forEach(function (b) { b.classList.toggle('on', b.dataset.t === id); });
      var rel = (links[id] || []).filter(function (l) { return ['part_of', 'type_of', 'used_in', 'equivalent_to', 'in_front_of'].indexOf(l.r.type) >= 0; }).slice(0, 8);
      $('#tc').innerHTML = '<div class="eyebrow">Selected part</div><div class="chips" style="margin-bottom:6px">' + catBadge(e) + verBadge(e) + '</div><h2 style="margin-top:0">' + esc(e.name) + '</h2>' + (e.aliases && e.aliases.length ? '<div class="aka">Also: ' + esc(e.aliases.slice(0, 4).join(', ')) + '</div>' : '') +
        '<p class="def">' + esc(e.summary) + '</p>' + (e.attested ? '<div class="callout ok" style="font-size:.88rem"><b>By ' + yearLabel(e.attested.by) + '.</b> ' + esc(e.attested.evidence) + '</div>' : '') +
        (rel.length ? '<div class="chips" style="margin:10px 0">' + rel.map(function (l) { return '<a class="chip" href="#/temple/' + kind + '" data-pick="' + l.other + '">' + esc(l.label) + ': ' + esc(byId[l.other].name) + '</a>'; }).join('') + '</div>' : '') +
        '<a class="btn primary" href="#/e/' + id + '">Open full entry</a><div class="partlist">' + present.map(function (t) { return '<button class="chip' + (t === id ? ' on' : '') + '" data-t="' + t + '">' + esc(byId[t].name) + '</button>'; }).join('') + '</div>';
      wireParts();
    }
    function wireParts() {
      $$('[data-t]', v).forEach(function (b) { b.onclick = function () { pick(b.dataset.t); }; });
      $$('[data-pick]', v).forEach(function (a) { a.onclick = function (ev) { ev.preventDefault(); pick(a.dataset.pick); }; });
    }
    $$('.hot', v).forEach(function (n) {
      n.addEventListener('click', function (ev) { ev.stopPropagation(); var el = n.closest('[data-term]'); if (el && byId[el.dataset.term]) pick(el.dataset.term); });
      n.addEventListener('keydown', function (ev) { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); if (byId[n.dataset.term]) pick(n.dataset.term); } });
      n.addEventListener('mousemove', function (ev) { var t = byId[n.dataset.term]; if (t) tipShow(ev, t.name); });
      n.addEventListener('mouseleave', tipHide);
    });
    wireParts();
  }

  /* ---------- TIMELINE ---------- */
  function vTimeline() {
    setTitle('Timeline');
    var rows = ['Nagara', 'Dravida', 'Vesara', 'Orissan', 'Karnata', 'General'].filter(function (s) { return terms.some(function (t) { return termStyle[t.id] === s && t.attested; }); });
    var x0 = -150, x1 = 1330, W = 1200, L = 110, rowH = 96;
    function X(y) { return L + (y - x0) / (x1 - x0) * (W - L - 20); }
    var hs = hist.filter(function (e) { return e.period; }).sort(function (a, b) { return a.period.from - b.period.from; }), lanesEnd = [], placed = [];
    hs.forEach(function (e) { var l = 0, xs = X(e.period.from); while (lanesEnd[l] != null && lanesEnd[l] > xs - 6) l++; var xe = Math.max(X(e.period.to), xs + 8); var lab = e.name.length * 7.2 + 14; lanesEnd[l] = xe + (xe - xs < lab ? lab : 0); placed.push({ e: e, lane: l, xs: xs, xe: xe }); });
    var histH = hs.length ? 60 + lanesEnd.length * 22 : 0, H = 70 + rows.length * rowH + histH;
    var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Timeline of temple terms and historical people by date">';
    for (var y = -100; y <= 1300; y += 100) { s += '<line x1="' + X(y) + '" y1="34" x2="' + X(y) + '" y2="' + (H - 10) + '" stroke="var(--line)" stroke-width="1"/><text x="' + X(y) + '" y="22" text-anchor="middle">' + (y === 0 ? '1 CE' : y < 0 ? (-y) + ' BCE' : y) + '</text>'; }
    s += '<line x1="' + X(1300) + '" y1="30" x2="' + X(1300) + '" y2="' + (H - 6) + '" stroke="var(--accent)" stroke-width="2.5"/><text x="' + (X(1300) - 6) + '" y="' + (H - 14) + '" text-anchor="end" style="fill:var(--accent);font-weight:700">limit of this dictionary: 1300 CE</text>';
    var col = { Nagara: '#c0501a', Dravida: '#3f5bb0', Orissan: '#a3324a', Karnata: '#1f7a72', Vesara: '#7b5aa6', General: '#b08224' };
    rows.forEach(function (st, ri) {
      var y0 = 44 + ri * rowH; if (ri % 2 === 0) s += '<rect x="0" y="' + y0 + '" width="' + W + '" height="' + rowH + '" fill="var(--surface2)" opacity=".4"/>';
      s += '<text class="rowlab" x="10" y="' + (y0 + rowH / 2 + 4) + '">' + st + '</text>';
      var items = terms.filter(function (t) { return termStyle[t.id] === st && t.attested; }).sort(function (a, b) { return a.attested.by - b.attested.by; });
      var lastX = []; items.forEach(function (t) {
        var cx = X(t.attested.by), lane = 0; while (lane < 5 && lastX[lane] != null && cx - lastX[lane] < 16) lane++; lastX[lane] = cx;
        s += '<circle class="dot" data-id="' + t.id + '" cx="' + cx + '" cy="' + (y0 + 16 + lane * 15) + '" r="6.5" fill="' + col[st] + '" stroke="var(--surface)" stroke-width="2"><title>' + esc(t.name + ' — by ' + yearLabel(t.attested.by)) + '</title></circle>';
      });
    });
    if (hs.length) {
      var hy = 44 + rows.length * rowH; s += '<rect x="0" y="' + hy + '" width="' + W + '" height="' + histH + '" fill="var(--surface2)" opacity=".4"/><text class="rowlab" x="10" y="' + (hy + 26) + '">People</text><text class="rowlab" x="10" y="' + (hy + 42) + '">and works</text>';
      placed.forEach(function (p) {
        var yy = hy + 16 + p.lane * 22, w = p.xe - p.xs, c = CATC[p.e.category] || '#888', inside = w > p.e.name.length * 7 + 14;
        s += '<g class="dot" data-id="' + p.e.id + '"><rect x="' + p.xs + '" y="' + yy + '" width="' + w + '" height="16" rx="8" fill="' + c + '" opacity=".85"><title>' + esc(p.e.name + ' — ' + periodLabel(p.e)) + '</title></rect><text x="' + (inside ? p.xs + 8 : (p.xe > X(1150) ? p.xs - 6 : p.xe + 6)) + '" y="' + (yy + 12) + '" text-anchor="' + (inside || p.xe <= X(1150) ? 'start' : 'end') + '" style="' + (inside ? 'fill:#fff' : '') + ';font-size:11px;pointer-events:none">' + esc(p.e.name) + '</text></g>';
      });
    }
    s += '</svg>';
    var h = '<h1>Timeline</h1><p class="lead">Temple terms are placed at the earliest dated evidence we found for the feature. Kings, writers and works are shown as bars covering the span given in their source. Everything sits at or before the 1300 CE limit. Click anything to open it.</p><div class="tl">' + s + '</div>' +
      '<p class="note" style="color:var(--muted);font-size:.9rem;margin-top:10px">The dating of a term is of the feature, not of the first time its name was written down. Where a source gives only a century for a person or work, the bar covers that whole century.</p>';
    var v = view(h);
    $$('.dot', v).forEach(function (d) { d.addEventListener('click', function () { location.hash = '#/e/' + d.dataset.id; }); });
  }
  function periodLabel(e) { var p = e.period; if (!p) return ''; function f(y) { return y < 0 ? (-y) + ' BCE' : y; } return f(p.from) + '–' + f(p.to) + ' CE'; }
  function vHistory() {
    setTitle('History');
    var st = { q: '', cat: '' }, cats = {}; hist.forEach(function (e) { cats[e.category] = 1; });
    var h = '<h1>History</h1><p class="lead">Kings, writers and works of the early period, each with a dated span taken from its source. Nothing here is later than 1300 CE. <a href="#/timeline">See them on the timeline →</a></p><div class="filters"><input class="field" id="q" type="search" placeholder="Filter…" aria-label="Filter">' +
      '<div class="grp"><span class="lab">Kind</span><button class="chip on" data-f="cat" data-v="">All</button>' + Object.keys(cats).sort().map(function (c) { return '<button class="chip" data-f="cat" data-v="' + c + '"><span class="dot" style="--c:' + (CATC[c] || '#888') + '"></span>' + Cap(c) + '</button>'; }).join('') + '</div><span class="count" id="cnt"></span></div><div class="grid" id="grid"></div>';
    var v = view(h);
    function draw() {
      var q = fold(st.q), rows = hist.filter(function (e) { return (!st.cat || e.category === st.cat) && (!q || enames(e).some(function (n) { return fold(n).indexOf(q) >= 0; })); }).sort(function (a, b) { return a.period.from - b.period.from; });
      $('#grid').innerHTML = rows.map(function (e) { return '<a class="card" href="#/e/' + e.id + '"><div class="chips">' + catBadge(e) + '<span class="badge plain">' + esc(periodLabel(e)) + '</span></div><h3>' + esc(e.name) + '</h3><p>' + esc(e.summary) + '</p></a>'; }).join('') || '<div class="empty">No match.</div>';
      $('#cnt').textContent = rows.length + ' shown';
    }
    wireFilters(v, st, draw); draw();
  }
  /* ---------- ABOUT ---------- */
  function vAbout() {
    setTitle('About');
    var n = checkedCount();
    view('<div class="reader"><h1>About and method</h1><p class="lead">The Virasat Dictionary is an open reference to early Indian heritage. <i>Virasat</i> means heritage.</p>' +
      '<h2>What is here</h2><p>The characters of the Ramayan and Mahabharat with their relationships and stories, and the vocabulary of the Indian temple. Later additions will cover historical kings, queens, sages, scholars, poets and writers.</p>' +
      '<h2>The 1300 CE limit</h2><p>Nothing dated after the end of the 13th century CE is included. Every temple term carries the earliest dated evidence we found, and the data checker rejects anything later.</p>' +
      '<h2>How facts are checked</h2><p>Every entry cites a text and a location. A ✓ means the fact was found in a book or translation we hold: ' + n.entries + ' of ' + D.entities.length + ' entries and ' + n.rels + ' of ' + D.relations.length + ' relationships have been checked. “Reviewed” means checked in a translation, not the Sanskrit original.</p>' +
      '<h2>Retellings differ</h2><p>The epics were retold many times. Where the Valmiki Ramayan and the Mahabharat’s retelling disagree, both are recorded as variants.</p>' +
      '<h2>Sources used</h2><ul class="srcs">' + Object.keys(D.sources).filter(function (k) { return D.sources[k].local; }).map(function (k) { return '<li>' + esc(D.sources[k].title) + '</li>'; }).join('') + '</ul>' +
      '<h2>Names</h2><p>Names follow short Hindi-style spellings (Ram, Lakshman, Arjun), with earlier spellings kept as aliases so searches still work.</p>' +
      '<h2>Licence</h2><p>Data: CC BY-SA 4.0, credit “Virasat Dictionary”. Code: MIT. The full source, data and verification log are on <a href="https://github.com/ibankapure-code/virasat-dictionary">GitHub</a>.</p></div>');
  }
  function checkedCount() { var e = D.entities.filter(function (x) { return checkedBooks(x) > 0; }).length, r = D.relations.filter(function (x) { return x.checked_in; }).length; return { entries: e, rels: r }; }
  function vNotFound() { setTitle('Not found'); view('<div class="empty"><h2>Not found</h2><p>We could not find that page. <a href="#/">Go home</a>.</p></div>'); }

  /* ---------- tooltip ---------- */
  var tipEl = $('#tip');
  function tipShow(ev, t) { if (!ev) return; tipEl.textContent = t; tipEl.hidden = false; tipEl.style.left = Math.min(window.innerWidth - 270, ev.clientX + 14) + 'px'; tipEl.style.top = (ev.clientY + 16) + 'px'; }
  function tipHide() { tipEl.hidden = true; }

  /* ---------- search palette ---------- */
  var pal = $('#palette'), pq = $('#pq'), pres = $('#pres'), pitems = [], psel = 0;
  function openSearch() { pal.hidden = false; pq.value = ''; psearch(''); setTimeout(function () { pq.focus(); }, 0); }
  function closeSearch() { pal.hidden = true; }
  function psearch(q) {
    q = fold(q.trim()); pitems = [];
    if (q.length >= 1) {
      D.entities.forEach(function (e) {
        var names = enames(e).map(fold), score = 0;
        names.forEach(function (n, i) { if (n === q) score = Math.max(score, 100); else if (n.indexOf(q) === 0) score = Math.max(score, 80 - i); else if (n.indexOf(q) >= 0) score = Math.max(score, 50 - i); });
        if (!score && q.length > 3 && fold(e.summary).indexOf(q) >= 0) score = 10;
        if (score) pitems.push({ s: score, href: '#/e/' + e.id, t: e.name, k: isTerm(e) ? 'term' : e.category });
      });
      D.stories.forEach(function (s) { var f = fold(s.title); if (f.indexOf(q) >= 0) pitems.push({ s: 60, href: '#/story/' + s.id, t: s.title, k: 'story' }); else if (q.length > 3 && fold(s.summary).indexOf(q) >= 0) pitems.push({ s: 8, href: '#/story/' + s.id, t: s.title, k: 'story' }); });
      pitems.sort(function (a, b) { return b.s - a.s || a.t.localeCompare(b.t); }); pitems = pitems.slice(0, 10);
    } else {
      pitems = [{ href: '#/people', t: 'Browse characters', k: 'page' }, { href: '#/stories', t: 'Browse stories', k: 'page' }, { href: '#/terms', t: 'Browse temple terms', k: 'page' }, { href: '#/temple', t: 'Interactive temple diagram', k: 'page' }, { href: '#/explore', t: 'Explore the network', k: 'page' }, { href: '#/timeline', t: 'Timeline of terms', k: 'page' }];
    }
    psel = 0; prender();
  }
  function prender() { pres.innerHTML = pitems.map(function (it, i) { return '<li role="option" class="' + (i === psel ? 'on' : '') + '" data-i="' + i + '"><span>' + esc(it.t) + '</span><small>' + esc(it.k) + '</small></li>'; }).join('') || '<li class="empty">No match</li>'; }
  pq.addEventListener('input', function () { psearch(pq.value); });
  pres.addEventListener('click', function (e) { var li = e.target.closest('li[data-i]'); if (li) { location.hash = pitems[+li.dataset.i].href; closeSearch(); } });
  pq.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowDown') { psel = Math.min(pitems.length - 1, psel + 1); prender(); e.preventDefault(); }
    else if (e.key === 'ArrowUp') { psel = Math.max(0, psel - 1); prender(); e.preventDefault(); }
    else if (e.key === 'Enter' && pitems[psel]) { location.hash = pitems[psel].href; closeSearch(); }
  });
  pal.addEventListener('click', function (e) { if (e.target === pal) closeSearch(); });
  document.addEventListener('keydown', function (e) {
    var typing = /input|textarea|select/i.test((e.target.tagName || ''));
    if (e.key === 'Escape') closeSearch();
    if ((e.key === '/' && !typing) || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k')) { e.preventDefault(); openSearch(); }
  });
  $('#openSearch').addEventListener('click', openSearch);

  /* ---------- theme, nav ---------- */
  function setTheme(t) { document.documentElement.setAttribute('data-theme', t); try { localStorage.setItem('vd-theme', t); } catch (e) { } }
  (function () { var t = null; try { t = localStorage.getItem('vd-theme'); } catch (e) { } if (!t) t = (window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches) ? 'dark' : 'light'; setTheme(t); })();
  $('#themeBtn').addEventListener('click', function () { setTheme(document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark'); route(); });
  $('#burger').addEventListener('click', function () { var n = $('#nav'); var o = n.classList.toggle('open'); $('#burger').setAttribute('aria-expanded', o); });

  /* ---------- router ---------- */
  function route() {
    killGraphs(); tipHide(); $('#nav').classList.remove('open');
    var raw = location.hash.replace(/^#\/?/, ''), p = raw.split('/').map(function (x) { try { return decodeURIComponent(x); } catch (e) { return x; } });
    var name = p[0] || '';
    if (name && !p[1] && byId[name] && ['people', 'terms', 'stories', 'temple', 'explore', 'timeline', 'history', 'about'].indexOf(name) < 0) { location.replace('#/e/' + name); return; }  // old-style links
    ({ '': vHome, people: vPeople, terms: vTerms, stories: vStories, story: function () { vStory(p[1]); }, e: function () { vEntry(p[1]); }, explore: function () { vExplore(p[1], p[2]); }, tree: function () { vTree(p[1]); }, temple: function () { vTemple(p[1]); }, timeline: vTimeline, history: vHistory, about: vAbout }[name] || vNotFound)();
    $$('nav a').forEach(function (a) { a.classList.toggle('on', a.dataset.nav === (name === 'e' || name === 'tree' ? '' : name === 'story' ? 'stories' : name)); });
    window.scrollTo(0, 0); var v = $('#view'); v.focus({ preventScroll: true });
  }
  window.addEventListener('hashchange', route);
  route();
})();
