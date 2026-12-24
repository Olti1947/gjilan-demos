(() => {
  const C = window.SALON, $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const phone = C.WHATSAPP_NUMBER.replace(/\D/g, '');
  const waLink = text => `https://wa.me/${phone}${text ? '?text=' + encodeURIComponent(text) : ''}`;

  const TXT = {
    sq: {
      services: { consult: 'Konsultë për ngjyrë', blonding: 'Bjonde e personalizuar', roots: 'Rrënjë dhe gloss', dimensional: 'Ngjyrë me dimension', full: 'Transformim i plotë', extensions: 'Konsultë për ekstensione', care: 'Trajtim dhe ondulim' },
      days: ['E hënë', 'E martë', 'E mërkurë', 'E enjte', 'E premte', 'E shtunë'],
      times: { morning: 'Paradite', afternoon: 'Pasdite', flexible: 'Kur të jetë e lirë' },
      tones: { 4: 'Kafe e errët', 5: 'Kafe e çelët', 6: 'Bjonde e errët', 7: 'Bjonde mesatare', 8: 'Bjonde e çelët', 9: 'Bjonde krem', 10: 'Bjonde perlë' },
      hello: n => `Përshëndetje ${n}, dua të rezervoj një termin.`, bye: 'Faleminderit!',
      l: { name: 'Emri', client: 'Klientja', service: 'Shërbimi', days: 'Ditët', time: 'Koha', tone: 'Ngjyra', note: 'Shënim' },
      client: { new: 'E re', returning: 'E rregullt' }, any: 'Çdo ditë',
      copied: 'Mesazhi u kopjua. Ngjite në WhatsApp.', copyFail: 'Nuk u kopjua. Shtype gjatë mesazhin dhe kopjoje vetë.',
      lift: ['E njëjta ngjyrë, më e freskët: një gloss në një vizitë.', 'Më e errët se sot: zakonisht mjafton një vizitë.', 'Hap i vogël: zakonisht mjafton një vizitë.', 'Ndryshim i dukshëm: zakonisht një deri dy vizita.', 'Ndryshim i madh: zakonisht dy deri tri vizita, që floku të mbetet i shëndetshëm.'],
      liftEnd: ' E saktësojmë në konsultë.',
      mailBad: 'Shkruaj një email të plotë, p.sh. emri@email.com.', mailSend: 'Duke dërguar…', mailErr: 'Emaili nuk u dërgua. Kontrollo internetin dhe provo përsëri.', mailOk: 'Je në listë. Të lajmërojmë me email.', mailDemo: 'Kështu duket konfirmimi. Në demo emaili nuk ruhet.'
    },
    en: {
      services: { consult: 'Color consultation', blonding: 'Custom blonding', roots: 'Root touch-up and gloss', dimensional: 'Dimensional color', full: 'Full transformation', extensions: 'Hand-tied extensions consult', care: 'Treatment and styling' },
      days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      times: { morning: 'Morning', afternoon: 'Afternoon', flexible: 'Flexible' },
      tones: { 4: 'Dark brown', 5: 'Light brown', 6: 'Dark blonde', 7: 'Medium blonde', 8: 'Light blonde', 9: 'Cream blonde', 10: 'Pearl blonde' },
      hello: n => `Hello ${n}, I’d like to reserve an appointment.`, bye: 'Thank you!',
      l: { name: 'Name', client: 'Client', service: 'Service', days: 'Days', time: 'Time', tone: 'Color', note: 'Note' },
      client: { new: 'New', returning: 'Returning' }, any: 'Any day',
      copied: 'Message copied. Paste it into WhatsApp.', copyFail: 'Copying didn’t work. Select the message and copy it yourself.',
      lift: ['Same color, fresher: one gloss visit.', 'Darker than today: one visit is usually enough.', 'A small step: one visit is usually enough.', 'A visible change: usually one to two visits.', 'A big change: usually two to three visits, so your hair stays healthy.'],
      liftEnd: ' We confirm it at your consult.',
      mailBad: 'Enter a full email address, like name@email.com.', mailSend: 'Sending…', mailErr: 'Your email wasn’t sent. Check your connection and try again.', mailOk: 'You’re on the list. We’ll email you.', mailDemo: 'This is the confirmation clients will see. The demo doesn’t save emails.'
    }
  };
  const store = { get: () => { try { return localStorage.getItem('tuana-lang'); } catch { return null; } }, set: v => { try { localStorage.setItem('tuana-lang', v); } catch {} } };
  let lang = store.get() || C.DEFAULT_LANG;
  if (!TXT[lang]) lang = 'sq';
  const T = () => TXT[lang];

  /* ---- language: Albanian lives in the HTML, English in data-en* ---- */
  const nodes = [];
  $$('[data-en]').forEach(el => nodes.push([v => (el.textContent = v), el.textContent, el.dataset.en]));
  [['alt', 'enAlt'], ['aria-label', 'enLabel']].forEach(([attr, key]) =>
    $$(attr === 'alt' ? '[data-en-alt]' : '[data-en-label]').forEach(el => nodes.push([v => el.setAttribute(attr, v), el.getAttribute(attr), el.dataset[key]])));

  const dlg = $('#sheet'), form = $('#rform'), svc = $('#service');
  let tone = null, message = '';

  function chips(host, type, name, items) {
    const on = new Set($$('input:checked', host).map(i => i.value));
    host.replaceChildren(...items.map(([value, text]) => {
      const l = document.createElement('label'), i = document.createElement('input'), s = document.createElement('span');
      Object.assign(i, { type, name, value, checked: on.size ? on.has(value) : value === 'flexible' });
      s.textContent = text; l.append(i, s); return l;
    }));
  }
  function setLang(l) {
    lang = l; store.set(l);
    document.documentElement.lang = l;
    nodes.forEach(([set, sq, en]) => set(l === 'sq' ? sq : en));
    const b = $('#lang'); b.textContent = l === 'sq' ? 'EN' : 'SQ'; b.lang = l === 'sq' ? 'en' : 'sq';
    b.setAttribute('aria-label', l === 'sq' ? 'Switch to English' : 'Kalo në shqip');
    const keep = svc.value;
    svc.replaceChildren(...Object.entries(T().services).map(([v, t]) => new Option(t, v)));
    if (keep) svc.value = keep;
    chips($('#days'), 'checkbox', 'day', T().days.map((d, i) => [String(i), d]));
    chips($('#times'), 'radio', 'time', Object.entries(T().times));
    clubSay(''); $('#copy-msg').textContent = '';
    toneText(); update();
  }

  /* ---- reservation message ---- */
  function build() {
    const d = new FormData(form), t = T(), days = d.getAll('day').map(i => t.days[i]);
    const val = k => (d.get(k) || '').trim(), rows = [];
    if (val('name')) rows.push([t.l.name, val('name')]);
    rows.push([t.l.client, t.client[d.get('client')]], [t.l.service, t.services[d.get('service')]],
      [t.l.days, days.length ? days.join(', ') : t.any], [t.l.time, t.times[d.get('time')]]);
    if (tone) rows.push([t.l.tone, `${t.tones[tone[0]]} > ${t.tones[tone[1]]}`]);
    if (val('note')) rows.push([t.l.note, val('note')]);
    return { rows, text: [t.hello(C.SALON_NAME), '', ...rows.map(([k, v]) => `*${k}:* ${v}`), '', t.bye].join('\n') };
  }
  function update() {
    const { rows, text } = build(); message = text;
    const p = $('#preview'); p.replaceChildren(T().hello(C.SALON_NAME) + '\n\n');
    rows.forEach(([k, v]) => { const b = document.createElement('strong'); b.textContent = k + ':'; p.append(b, ` ${v}\n`); });
    p.append('\n' + T().bye);
    $('#go').href = waLink(text);
    $('#tone-pick').hidden = !tone;
    if (tone) $('#tone-chip').textContent = `${T().l.tone}: ${T().tones[tone[0]]} > ${T().tones[tone[1]]}`;
  }
  function open(el) {
    const { service, client } = el.dataset;
    if (client) form.elements.client.value = client;
    if (service) svc.value = service;
    if ('tone' in el.dataset) tone = picked();
    $('#copy-msg').textContent = '';
    closeNav(); update(); dlg.showModal();
    $('.sheet-b').scrollTop = 0; document.documentElement.style.overflow = 'hidden';
  }
  if (typeof dlg.showModal === 'function') document.addEventListener('click', e => {
    const el = e.target.closest('[data-reserve]');
    if (el && !(e.metaKey || e.ctrlKey || e.shiftKey)) { e.preventDefault(); open(el); }
  });
  $$('a[data-reserve],[data-wa-direct]').forEach(a => (a.href = waLink()));   // works even if the drawer can't open
  form.addEventListener('input', update); form.addEventListener('submit', e => e.preventDefault());
  $('#close').onclick = () => dlg.close();
  dlg.addEventListener('mousedown', e => { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener('close', () => (document.documentElement.style.overflow = ''));
  $('#tone-x').onclick = () => { tone = null; update(); $('#sheet-t').focus(); };
  $('#copy').onclick = async () => {
    let ok = true;
    try { await navigator.clipboard.writeText(message); }
    catch {
      const ta = document.createElement('textarea'); ta.value = message; dlg.append(ta); ta.select();
      try { ok = document.execCommand('copy'); } catch { ok = false; } ta.remove(); $('#copy').focus();
    }
    $('#copy-msg').textContent = ok ? T().copied : T().copyFail;
  };

  /* ---- color picker ---- */
  const picked = () => ['from', 'to'].map(n => +$(`input[name=${n}]:checked`).value);
  function toneText() {
    const [a, b] = picked(), n = b - a;
    $('#from-name').textContent = T().tones[a]; $('#to-name').textContent = T().tones[b];
    $('#tone-text').textContent = T().lift[n === 0 ? 0 : n < 0 ? 1 : n <= 2 ? 2 : n <= 3 ? 3 : 4] + T().liftEnd;
  }
  $('.tone-grid').addEventListener('change', () => { toneText(); if (tone) tone = picked(); });

  /* ---- reviews ---- */
  const track = $('#track'), cards = $$('.story', track), prev = $('#prev'), next = $('#next');
  let at = 0;
  const base = () => cards[0].offsetLeft;
  const show = i => {
    at = i; const s = `${i + 1} / ${cards.length}`;
    if ($('#count').textContent !== s) $('#count').textContent = s;
    prev.disabled = i === 0; next.disabled = i === cards.length - 1;
  };
  const go = i => {
    i = Math.max(0, Math.min(cards.length - 1, i));
    track.scrollTo({ left: cards[i].offsetLeft - base(), behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' });
    hold = Date.now() + 700; show(i);
  };
  let hold = 0;
  prev.onclick = () => go(at - 1); next.onclick = () => go(at + 1);
  track.addEventListener('keydown', e => { const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (d) { e.preventDefault(); go(at + d); } });
  track.addEventListener('scroll', () => {
    if (Date.now() < hold) return;
    if (track.scrollLeft + track.clientWidth >= track.scrollWidth - 4) return show(cards.length - 1);
    const x = track.scrollLeft + base();
    show(cards.reduce((b, c, i) => Math.abs(c.offsetLeft - x) < Math.abs(cards[b].offsetLeft - x) ? i : b, 0));
  }, { passive: true });
  show(0);

  /* ---- waitlist ---- */
  const club = $('#club'), mail = $('#email');
  function clubSay(text, cls = '') { const m = $('#club-msg'); m.textContent = text; m.className = cls; mail.setAttribute('aria-invalid', cls === 'err'); }
  mail.addEventListener('input', () => clubSay(''));
  club.addEventListener('submit', async e => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(mail.value.trim())) { clubSay(T().mailBad, 'err'); return mail.focus(); }
    if (!C.WAITLIST_ENDPOINT) { club.reset(); return clubSay(T().mailDemo, 'ok'); }
    const b = $('button', club); b.disabled = true; clubSay(T().mailSend);
    try {
      const r = await fetch(C.WAITLIST_ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ email: mail.value.trim(), lang }) });
      if (!r.ok) throw 0;
      club.reset(); clubSay(T().mailOk, 'ok');
    } catch { clubSay(T().mailErr, 'err'); }
    b.disabled = false;
  });

  /* floating button waits until the hero's own buttons have scrolled away */
  if ('IntersectionObserver' in window) new IntersectionObserver(([e]) => $('.fab').classList.toggle('off', e.isIntersecting)).observe($('.hero .cta'));

  /* ---- header ---- */
  const nav = $('#nav'), burger = $('#burger');
  function closeNav() { nav.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); }
  burger.onclick = () => burger.setAttribute('aria-expanded', String(nav.classList.toggle('open')));
  nav.addEventListener('click', closeNav);
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { closeNav(); burger.focus(); } });
  $('#lang').onclick = () => setLang(lang === 'sq' ? 'en' : 'sq');
  $('[data-tel]').href = 'tel:+' + phone; $('[data-ig]').href = C.INSTAGRAM;
  setLang(lang);
})();
