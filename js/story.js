/**
 * The "Historie" view: renders window.FAMILY_STORY (data/story-da.js) as a
 * long-form reading page with chapter navigation, photos and person links.
 */
window.STORY_VIEW = (() => {
  const story = window.FAMILY_STORY;
  const HASH = '#historie';

  let root = null;
  let app = null;
  let active = false;
  let navLinks = [];
  let currentId = null;

  const escapeHtml = (str) => String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

  // [[person-id|text]] becomes a link that opens the profile
  const prose = (str) => escapeHtml(str).replace(
    /\[\[([^|\]]+)\|([^\]]+)\]\]/g,
    (_, id, label) => `<a href="#${id}" role="button" class="story-person" data-person-id="${id}">${label}</a>`
  );

  const branchColor = (id) => (app.data.branches[id] || app.data.branches.root).color;

  function figureHtml(b, eager) {
    const cls = ['story-figure', b.wide && 'is-wide', b.small && 'is-small', b.portrait && 'is-portrait'].filter(Boolean).join(' ');
    return `
      <figure class="${cls}">
        <button type="button" class="story-image" data-full="${b.full || b.fig}" data-caption="${escapeHtml(b.caption)}" aria-label="Vis stort: ${escapeHtml(b.alt)}">
          <img src="${b.fig}" width="${b.width}" height="${b.height}" alt="${escapeHtml(b.alt)}"${eager ? '' : ' loading="lazy"'} />
        </button>
        <figcaption>${escapeHtml(b.caption)}</figcaption>
      </figure>`;
  }

  // Map of the four families' home parishes, drawn from the app's own map data
  function mapHtml(b) {
    const W = 680;
    const H = 690;
    const lon0 = 7.4;
    const lon1 = 16.2;
    const rad = Math.PI / 180;
    const k = W / ((lon1 - lon0) * rad);
    const merc = (lat) => Math.log(Math.tan(Math.PI / 4 + (lat * rad) / 2));
    const top = merc(59.55);
    const xy = (lon, lat) => [(lon - lon0) * rad * k, (top - merc(lat)) * k];

    const land = (window.EUROPE_MAP_DATA || [])
      .filter(f => ['DNK', 'SWE', 'NOR', 'DEU'].includes(f.id))
      .map(f => f.polys.map(poly => poly.map(ring =>
        ring.map((pt, i) => `${i ? 'L' : 'M'}${xy(pt[0], pt[1]).map(n => n.toFixed(1)).join(',')}`).join('') + 'Z'
      ).join('')).join(''))
      .map(d => `<path d="${d}" />`).join('');

    // place id, label, branch, label offset and anchor
    const points = [
      ['kracklinge', 'Kräcklinge', 'larsen', -12, 5, 'end'],
      ['kolstrup', 'Ladby', 'larsen', 11, 5, 'start'],
      ['egtved', 'Egtved', 'schjonnemann', -11, 7, 'end'],
      ['hammelev', 'Hammelev', 'horlyk', -10, 17, 'end'],
      ['vandborg', 'Vandborg', 'jensen', 12, 5, 'start']
    ];
    const [kx, ky] = xy(app.data.places.kolding.lon, app.data.places.kolding.lat);
    const marks = points.map(([id, label, branch, dx, dy, anchor]) => {
      const pl = app.data.places[id];
      const [x, y] = xy(pl.lon, pl.lat);
      const color = branchColor(branch);
      const bend = Math.hypot(x - kx, y - ky) * 0.16;
      return `
        <path class="story-map-route" d="M${x},${y} Q${(x + kx) / 2},${(y + ky) / 2 - bend} ${kx},${ky}" stroke="${color}" />
        <circle cx="${x}" cy="${y}" r="5.5" fill="${color}" />
        <text x="${x + dx}" y="${y + dy}" text-anchor="${anchor}">${label}</text>`;
    }).join('');

    return `
      <figure class="story-figure story-map">
        <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Kort: linjer fra Kräcklinge i Sverige, Ladby på Fyn, Egtved, Hammelev og Vandborg mødes i Kolding">
          <g class="story-map-land">${land}</g>
          ${marks}
          <circle cx="${kx}" cy="${ky}" r="7" class="story-map-home" />
          <text x="${kx + 13}" y="${ky - 5}" class="story-map-home-label">Kolding</text>
        </svg>
        <figcaption>${escapeHtml(b.caption)}</figcaption>
      </figure>`;
  }

  function blockHtml(b) {
    if (b.p) return `<p>${prose(b.p)}</p>`;
    if (b.quote) return `<blockquote><p>${escapeHtml(b.quote)}</p><footer>${escapeHtml(b.by)}</footer></blockquote>`;
    if (b.map) return mapHtml(b);
    return figureHtml(b);
  }

  function sourceHtml(s) {
    return s.url
      ? `<li><a href="${s.url}" target="_blank" rel="noopener noreferrer">${escapeHtml(s.label)}</a></li>`
      : `<li>${escapeHtml(s.label)}</li>`;
  }

  function chapterHtml(c) {
    return `
      <article class="story-chapter" data-chapter="${c.id}" aria-labelledby="story-h-${c.id}" style="--chapter:${branchColor(c.branch)}">
        <header>
          <h2 id="story-h-${c.id}" tabindex="-1">${escapeHtml(c.title)}</h2>
          <p class="story-when">${escapeHtml(c.when)}</p>
        </header>
        ${c.blocks.map(blockHtml).join('')}
        <details class="story-proof">
          <summary>Hvor sikkert er det?</summary>
          <p>${escapeHtml(c.certainty)}</p>
          <ul>${c.sources.map(sourceHtml).join('')}</ul>
        </details>
      </article>`;
  }

  function html() {
    const { hero, questions } = story;
    return `
      <div class="story-layout">
        <nav class="story-nav" aria-label="Kapitler">
          <ol>
            ${story.chapters.map(c => `<li><a href="${HASH}/${c.id}" data-chapter-link="${c.id}" style="--chapter:${branchColor(c.branch)}">${escapeHtml(c.title)}</a></li>`).join('')}
          </ol>
        </nav>
        <div class="story-main">
          <header class="story-head">
            <h1>${escapeHtml(story.title)}</h1>
            <p class="story-lead">${escapeHtml(story.lead)}</p>
          </header>
          ${figureHtml({ ...hero, fig: hero.src }, true)}
          ${story.chapters.map(chapterHtml).join('')}
          <section class="story-questions" aria-labelledby="story-h-questions">
            <h2 id="story-h-questions">${escapeHtml(questions.title)}</h2>
            <p>${escapeHtml(questions.intro)}</p>
            <ul>${questions.items.map(q => `<li>${escapeHtml(q)}</li>`).join('')}</ul>
          </section>
        </div>
      </div>`;
  }

  const setHash = (hash) => history.replaceState(null, '', hash || location.pathname + location.search);

  function markCurrent(id) {
    if (id === currentId) return;
    currentId = id;
    for (const a of navLinks) {
      const on = a.dataset.chapterLink === id;
      if (on) {
        a.setAttribute('aria-current', 'true');
        // Keep the current chapter in view in the horizontal list on phones
        const list = a.closest('ol');
        if (list.scrollWidth > list.clientWidth) {
          list.scrollLeft = a.offsetLeft - (list.clientWidth - a.offsetWidth) / 2;
        }
      } else {
        a.removeAttribute('aria-current');
      }
    }
    if (active) setHash(id ? `${HASH}/${id}` : HASH);
  }

  function onScroll() {
    if (!active) return;
    const line = root.getBoundingClientRect().top + root.clientHeight * 0.35;
    let id = null;
    for (const el of root.querySelectorAll('.story-chapter')) {
      if (el.getBoundingClientRect().top <= line) id = el.dataset.chapter;
    }
    markCurrent(id);
  }

  function goTo(id, focus) {
    const el = root.querySelector(`[data-chapter="${CSS.escape(id)}"]`);
    if (!el) return;
    el.scrollIntoView({ block: 'start' });
    if (focus) el.querySelector('h2').focus({ preventScroll: true });
  }

  function openFromHash() {
    const m = location.hash.match(/^#historie(?:\/([\w-]+))?$/);
    if (!m) return;
    app.show();
    if (m[1]) goTo(m[1], false);
  }

  function mount(el, appApi) {
    root = el;
    app = appApi;
    root.innerHTML = html();
    navLinks = Array.from(root.querySelectorAll('[data-chapter-link]'));

    root.addEventListener('click', (e) => {
      const person = e.target.closest('[data-person-id]');
      if (person) {
        e.preventDefault();
        return app.openPerson(person.dataset.personId);
      }
      const image = e.target.closest('[data-full]');
      if (image) return app.openImage(image.dataset.full, image.dataset.caption);
      const link = e.target.closest('[data-chapter-link]');
      if (link && !e.metaKey && !e.ctrlKey && !e.shiftKey) {
        e.preventDefault();
        goTo(link.dataset.chapterLink, true);
      }
    });

    let queued = false;
    root.addEventListener('scroll', () => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => {
        queued = false;
        onScroll();
      });
    }, { passive: true });

    window.addEventListener('hashchange', openFromHash);
    requestAnimationFrame(openFromHash);
  }

  function setActive(on) {
    if (on === active) return;
    active = on;
    if (on) setHash(currentId ? `${HASH}/${currentId}` : HASH);
    else if (location.hash.startsWith(HASH)) setHash('');
  }

  return { mount, setActive };
})();
