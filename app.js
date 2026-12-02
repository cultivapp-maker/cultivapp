// Pantallas y navegación de CultivApp.
(function () {
  const S = window.Store;
  const app = document.getElementById('app');
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const clone = o => JSON.parse(JSON.stringify(o));

  // ---------- iconos ----------
  const P = {
    home: '<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',
    task: '<rect x="4" y="3" width="16" height="18" rx="3"/><path d="M8 9l2 2 3-4"/><path d="M8 16h8"/>',
    star: '<path d="M12 3l2.800 5.700 6.200.9-4.500 4.400 1 6.200L12 17.200 6.500 20.200l1-6.200L3 9.600l6.200-.9z"/>',
    users: '<circle cx="9" cy="8" r="4"/><path d="M2 21c0-4 3-7 7-7s7 3 7 7"/><path d="M16 4a4 4 0 010 8"/><path d="M19 14c2 1 3 3.500 3 7"/>',
    book: '<path d="M4 5a2 2 0 012-2h13v16H6a2 2 0 00-2 2z"/><path d="M4 21V5"/><path d="M9 8h6"/>',
    check: '<path d="M5 12l5 5 9-10"/>', back: '<path d="M19 12H5"/><path d="M11 6l-6 6 6 6"/>',
    arrow: '<path d="M5 12h14"/><path d="M13 6l6 6-6 6"/>', clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    off: '<path d="M2 2l20 20"/><path d="M8.5 16.5a5 5 0 017 0"/><path d="M2 8.8a15 15 0 014.2-2.7"/><path d="M10.7 5.1A15 15 0 0122 8.8"/><path d="M5 12.9a10 10 0 015.2-2.8"/><path d="M19 12.9a10 10 0 00-2.4-1.9"/><path d="M12 20h.01"/>',
    eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.500-7 8-7s8 3 8 7"/>',
    lock: '<rect x="5" y="11" width="14" height="10" rx="3"/><path d="M8 11V8a4 4 0 018 0v3"/>',
    send: '<path d="M22 2L11 13"/><path d="M22 2l-7 20-4-9-9-4z"/>', chat: '<path d="M4 5h16v11H9l-5 4z"/>',
    logout: '<path d="M9 4H5v16h4"/><path d="M16 8l4 4-4 4"/><path d="M20 12H9"/>', plus: '<path d="M12 5v14"/><path d="M5 12h14"/>',
    trash: '<path d="M4 7h16"/><path d="M9 7V4h6v3"/><path d="M6 7l1 13h10l1-13"/>', pencil: '<path d="M4 20l4-1 11-11-3-3L5 16z"/>',
    sprout: '<path d="M12 21V11"/><path d="M12 11c0-4 3-6 7-6 0 4-3 6-7 6z"/><path d="M12 15c0-3-2.500-5-6-5 0 3 2.500 5 6 5z"/>',
    refresh: '<path d="M3 12a9 9 0 0115-6.700L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 01-15 6.700L3 16"/><path d="M3 21v-5h5"/>',
    x: '<path d="M6 6l12 12"/><path d="M18 6L6 18"/>', up: '<path d="M12 16V4"/><path d="M7 9l5-5 5 5"/><path d="M5 20h14"/>'
  };
  const I = (n, s, c, w, fill) => `<svg width="${s || 28}" height="${s || 28}" viewBox="0 0 24 24" fill="${fill || 'none'}" stroke="${c || '#138A5E'}" stroke-width="${w || 2.2}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex:none">${P[n]}</svg>`;

  const CROPS = {
    platano: { n: 'Plátano', bg: '#FFF0A8', ic: s => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7c1 8 7 13 16 11-1 2-4 4-8 4C6 22 2 15 4 7z" fill="#F2C94C" stroke="#B8901A" stroke-width="1.4" stroke-linejoin="round"/><path d="M4 7c1-2 2-3 3-4" stroke="#6B8E23" stroke-width="2.2" stroke-linecap="round" fill="none"/></svg>` },
    cacao: { n: 'Cacao', bg: '#FFD9E5', ic: s => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5c4 2.5 6.500 7 5.500 12-.8 4-3 6.500-5.500 7-2.500-.5-4.700-3-5.500-7-1-5 1.500-9.500 5.500-12z" fill="#D9822B" stroke="#7A3F12" stroke-width="1.4" stroke-linejoin="round"/><path d="M12 3v18M9 6.500c-1.200 4-1.200 8 .3 12M15 6.500c1.200 4 1.200 8-.3 12" fill="none" stroke="#7A3F12" stroke-width="1.100" stroke-linecap="round"/></svg>` },
    limon: { n: 'Limón Tahití', bg: '#D9F5C0', ic: s => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="13" r="8.500" fill="#8FCB2E" stroke="#4F7F1A" stroke-width="1.400"/><path d="M7.500 9.500c1-1.500 2.200-2.300 3.500-2.600" fill="none" stroke="#DFF5A8" stroke-width="1.600" stroke-linecap="round"/><path d="M12 4.500c.5-1.600 1.800-2.500 4-2.500-.2 2-1.500 3.200-4 2.500z" fill="#3FA34D"/></svg>` },
    cafe: { n: 'Café', bg: '#F2E1D2', ic: s => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" aria-hidden="true"><ellipse cx="12" cy="12" rx="7" ry="9.500" transform="rotate(35 12 12)" fill="#8B5A33" stroke="#4A2C17" stroke-width="1.400"/><path d="M17 6c-6 1-2 7-5 8.500S7 15 7 18" fill="none" stroke="#F2E1D2" stroke-width="1.800" stroke-linecap="round"/></svg>` },
    otro: { n: 'Otro', bg: '#DDF3E4', ic: s => I('sprout', s, '#138A5E', 2) }
  };
  // PDF de las guías reales (guias/): se abren en el visor del celular o del computador
  const PDFS = { platano: ['guia', 'plan'], cacao: ['guia', 'plan'], limon: ['guia', 'plan'], cafe: ['guia'] };
  const pdfUrl = (g, kind) => ((PDFS[g.crop] || []).includes(kind) ? `guias/${g.crop}-${kind}.pdf` : null);
  const pdfCard = (url, label, sub) => `<div class="card pdfc"><span class="ico" style="background:#FFD9E5">${I('book', 30, '#B0185A', 2.2)}</span><div class="grow"><b>${label}</b><span class="d">${sub}</span></div>
    <a class="ibtn sm" href="${url}" target="_blank" rel="noopener">Abrir</a><button class="ibtn sm" data-act="savepdf" data-u="${url}" data-pdf="${url}">Guardar sin internet</button></div>`;
  const crop = g => CROPS[g.crop] || CROPS.otro;
  const cname = g => (CROPS[g.crop] && g.crop !== 'otro' ? CROPS[g.crop].n : g.title);

  // ---------- piezas comunes ----------
  const first = n => String(n || '').trim().split(/\s+/)[0] || '';
  const COLORS = ['#E0366B', '#2A6FA3', '#7A4A2B', '#138A5E', '#8A6200'];
  const colorOf = s => COLORS[[...String(s)].reduce((a, c) => a + c.charCodeAt(0), 0) % COLORS.length];
  const avatar = (name, cls) => `<div class="${cls || 'avatar'}" style="background:${colorOf(name)}" aria-hidden="true">${esc((name || '?')[0].toUpperCase())}</div>`;
  const greet = () => { const h = new Date().getHours(); return h < 12 ? 'Buenos días' : h < 19 ? 'Buenas tardes' : 'Buenas noches'; };
  const back = (href, label) => `<div class="top"><a class="back" href="${href}">${I('back', 26, '#138A5E', 2.8)}${label || 'Volver'}</a></div>`;
  const title = (t, sub) => `<div class="pad" style="padding-top:14px"><h1 class="t">${esc(t)}</h1>${sub ? `<p class="sub">${esc(sub)}</p>` : ''}</div>`;
  const stars = n => [0, 1, 2].map(i => I('star', 26, i < n ? '#B8901A' : '#CFE8D5', 2, i < n ? '#FFD84D' : '#E3EFE5')).join('');
  const starsFor = p => { if (p.score == null) return null; if (!p.total) return 3; const r = p.score / p.total; return r >= 1 ? 3 : r >= 0.6 ? 2 : r > 0 ? 1 : 0; };

  function statusChip() {
    let ic, t, tag = 'button';
    if (!S.REMOTE) { ic = I('check', 22); t = 'Guardado en este celular'; tag = 'span'; }
    else if (S.isSyncing()) { ic = I('refresh', 22); t = 'Sincronizando…'; }
    else if (!navigator.onLine) { ic = I('off', 22); t = 'Sin internet: todo funciona'; }
    else if (S.pending()) { ic = I('refresh', 22, '#B0185A'); t = 'Por enviar: ' + S.pending() + ' (toca)'; }
    else { ic = I('check', 22); t = 'Todo al día'; }
    return `<${tag} class="chipS"${tag === 'button' ? ' data-act="sync"' : ''}>${ic}${t}</${tag}>`;
  }
  const logoutBtn = `<button class="ibtn sm" data-act="logout">${I('logout', 22, '#10261B', 2.4)}Salir</button>`;

  const studentNav = a => `<nav class="nav" aria-label="Menú">${[['#/', 'Inicio', 'home', 'i'], ['#/tareas', 'Tareas', 'task', 't'], ['#/notas', 'Mi nota', 'star', 'n']]
    .map(([h, l, ic, k]) => `<a href="${h}"${a === k ? ' class="on"' : ''}>${I(ic, 30, a === k ? '#138A5E' : '#4E6657')}${l}</a>`).join('')}</nav>`;
  const teacherNav = a => { const n = S.pendingDoubts(); return `<nav class="nav" aria-label="Menú del docente">${[['#/d', 'Inicio', 'home', 'i'], ['#/d/alumnos', 'Alumnos', 'users', 'a'], ['#/d/guias', 'Guías', 'book', 'g'], ['#/d/dudas', 'Dudas', 'chat', 'd']]
    .map(([h, l, ic, k]) => `<a href="${h}"${a === k ? ' class="on"' : ''}>${I(ic, 28, a === k ? '#138A5E' : '#4E6657')}${l}${k === 'd' && n ? `<span class="badge" aria-label="${n} dudas nuevas">${n}</span>` : ''}</a>`).join('')}</nav>`; };

  const notFound = () => `${back('#/')}<div class="empty">No encontramos esta página.</div>`;
  let flash = '';
  const takeFlash = () => { const f = flash; flash = ''; return f; };

  // ---------- entrar ----------
  function viewLogin() {
    return `<div class="hero"><svg class="bg" viewBox="0 0 390 300" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><circle cx="318" cy="70" r="34" fill="#FFD84D"/><path d="M0 215C70 170 140 200 210 180C280 160 340 190 390 170L390 300H0Z" fill="#3FBF85"/><path d="M0 250C80 215 150 245 230 225C300 208 350 232 390 222L390 300H0Z" fill="#0B5A3C"/><path d="M0 278C90 252 170 280 250 266C320 254 360 270 390 266L390 300H0Z" fill="#F3F9EC"/></svg>
      <div class="in"><div class="logo">${I('sprout', 46, '#138A5E', 2)}</div><h1>CultivApp</h1><p>Aprende en tu finca</p></div></div>
    <form class="pad stack" data-form="login" style="padding-top:6px" novalidate>
      <h2 class="disp" style="font-size:26px;font-weight:700">Entra con tu usuario</h2>
      <div class="field"><label for="u">Tu usuario</label><div class="inp">${I('user', 26, '#138A5E', 2).replace('<svg ', '<svg class="lead" ')}<input id="u" name="u" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" required></div></div>
      <div class="field"><label for="p">Tu contraseña</label><div class="inp">${I('lock', 26, '#138A5E', 2).replace('<svg ', '<svg class="lead" ')}<input id="p" name="p" type="password" autocomplete="current-password" required><button type="button" class="eye" data-act="eye" aria-label="Mostrar contraseña">${I('eye', 26)}</button></div></div>
      <div id="msg" role="alert"></div>
      <button class="btn" type="submit">Entrar ${I('arrow', 28, '#10261B', 2.6)}</button>
      ${S.REMOTE
        ? `<div class="note">${I('off', 30)}<span>Entras una vez con internet. Después funciona sin señal.</span></div>`
        : `<div class="note" style="flex-direction:column;align-items:stretch"><span><b>Modo demostración.</b> Todo se guarda solo en este celular.</span>
            <div class="chips"><button type="button" class="ibtn sm" data-act="demo" data-u="maria.rios" data-p="finca2026">Entrar como estudiante</button><button type="button" class="ibtn sm" data-act="demo" data-u="profe" data-p="profe123">Entrar como docente</button></div></div>`}
    </form>`;
  }

  // ---------- estudiante ----------
  function viewHome() {
    const u = S.me(), gs = S.guides(), done = S.doneCount(u.id), pct = gs.length ? Math.round(done / gs.length * 100) : 0;
    const tiles = gs.map(g => { const c = crop(g), d = S.progressOf(u.id, g.id).done;
      return `<a class="card tile" href="#/guia/${esc(g.id)}"><span class="tbg" style="background:${c.bg}">${c.ic(52)}</span><span class="tname">${esc(cname(g))}</span>
        <span class="tstate">${d ? I('star', 18, '#8A6200', 2.6, '#FFD84D') + 'Terminada' : I('check', 18, '#138A5E', 3) + 'Lista'}</span></a>`; }).join('');
    return `<div class="stack pad" style="padding-top:30px"><div class="row">${avatar(u.name)}<div class="grow"><p class="muted" style="font-size:17px">${greet()}</p><h1 class="t">Hola, ${esc(first(u.name))}</h1></div>${logoutBtn}</div>${statusChip()}</div>
      <div class="prog"><div class="row" style="justify-content:space-between;align-items:baseline"><span class="disp" style="font-size:22px;font-weight:700">Tu avance</span><b style="font-size:18px">${done} de ${gs.length} guías</b></div><div class="track" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100"><i style="width:${pct}%"></i></div></div>
      <h2 class="s">¿Qué quieres aprender hoy?</h2>
      ${gs.length ? `<div class="grid2">${tiles}</div>` : `<div class="empty">Todavía no hay guías en este celular.<br>Conéctate a internet para bajarlas.${S.REMOTE ? `<button class="btn sec" data-act="sync">${I('refresh', 26)}Buscar guías</button>` : ''}</div>`}
      ${studentNav('i')}`;
  }

  function viewTareas() {
    const u = S.me();
    const rows = S.guides().map(g => { const c = crop(g), p = S.progressOf(u.id, g.id), n = g.tasks.filter((_, i) => p.tasks[i]).length;
      return `<a class="card row" href="#/actividad/${esc(g.id)}"><span class="ico" style="background:${c.bg};border-radius:50%">${c.ic(36)}</span><div class="grow"><b class="disp" style="font-size:24px;line-height:1.05">${esc(cname(g))}</b><p class="muted" style="font-size:16px;margin:2px 0 6px">${p.done ? 'Terminada' : n + ' de ' + g.tasks.length + ' tareas'}</p><div class="track l" style="height:10px"><i style="width:${g.tasks.length ? Math.round(n / g.tasks.length * 100) : 0}%"></i></div></div>${p.done ? I('check', 28, '#138A5E', 3) : I('arrow', 26)}</a>`; }).join('');
    return `${title('Mis tareas', 'Toca una guía para hacer la actividad')}<div class="stack pad" style="padding-top:16px">${rows || '<div class="empty">Aún no hay tareas.</div>'}</div>${studentNav('t')}`;
  }

  function viewGuia(id) {
    const g = S.guide(id); if (!g) return notFound();
    const c = crop(g);
    return `${back('#/')}<div class="hdrcrop"><div class="big" style="background:${c.bg}">${c.ic(58)}</div><div><p class="kick">${esc(cname(g) === g.title ? '' : cname(g))}</p><h1 class="t" style="font-size:31px">${esc(g.title)}</h1></div></div>
      <div class="stack pad" style="padding-top:16px">${pdfUrl(g, 'guia') ? pdfCard(pdfUrl(g, 'guia'), 'Guía completa en PDF', 'Con todas las explicaciones') : ''}${g.steps.map((s, i) => `<div class="card step"><div class="num">${i + 1}</div><div class="grow"><b>${esc(s.t)}</b>${s.d ? `<span class="d">${esc(s.d)}</span>` : ''}</div><div class="ico" style="background:${c.bg}">${c.ic(34)}</div></div>`).join('')}</div>
      <div class="bar"><a class="btn sec" href="#/duda/${esc(g.id)}">${I('chat', 26, '#2A6FA3')}Tengo una duda</a><a class="btn" href="#/actividad/${esc(g.id)}">Hacer la actividad ${I('arrow', 28, '#10261B', 2.6)}</a></div>`;
  }

  function viewActividad(id) {
    const g = S.guide(id); if (!g) return notFound();
    const u = S.me(), p = S.progressOf(u.id, id), c = crop(g), n = g.tasks.filter((_, i) => p.tasks[i]).length, all = n === g.tasks.length;
    const cta = !all ? `<button class="btn" disabled>Marca todas las tareas</button>`
      : g.questions.length ? `<a class="btn" href="#/quiz/${esc(id)}">Seguir a la autoevaluación ${I('arrow', 28, '#10261B', 2.6)}</a>`
      : `<button class="btn" data-act="finish" data-g="${esc(id)}">¡Terminé! ${I('check', 28, '#10261B', 3)}</button>`;
    return `<div class="top"><a class="back" href="#/guia/${esc(id)}">${I('back', 26, '#138A5E', 2.8)}Volver</a><span class="pill" style="background:${c.bg}">${esc(cname(g))}</span></div>
      ${title('Actividad para casa', 'Hazla en tu finca. Toca cada tarea cuando la termines.')}
      <div class="pad" style="padding-top:14px"><div class="row" style="justify-content:space-between;font-weight:800;margin-bottom:6px"><span>${n} de ${g.tasks.length}</span></div><div class="track l" role="progressbar" aria-valuenow="${n}" aria-valuemax="${g.tasks.length}"><i style="width:${g.tasks.length ? Math.round(n / g.tasks.length * 100) : 100}%"></i></div></div>
      <div class="stack pad" style="padding-top:16px">${g.tasks.map((t, i) => `<button class="task${p.tasks[i] ? ' done' : ''}" data-act="task" data-g="${esc(id)}" data-i="${i}" aria-pressed="${!!p.tasks[i]}"><span class="box">${p.tasks[i] ? I('check', 28, '#fff', 3.4) : ''}</span><span><b>${esc(t)}</b><span class="d">${p.tasks[i] ? 'Hecha' : 'Toca cuando la termines'}</span></span></button>`).join('') || '<div class="empty">Esta guía no tiene tareas.</div>'}</div>
      <div class="bar">${S.REMOTE ? `<div class="note" style="padding:8px 12px;font-size:15px">${navigator.onLine ? I('check', 22) : I('off', 22)}<span>${navigator.onLine ? 'Tu avance se guarda solo.' : 'Se guarda en tu celular y se envía cuando haya internet.'}</span></div>` : ''}${cta}</div>`;
  }

  let Q = null;
  function viewQuiz(id) {
    const g = S.guide(id); if (!g || !g.questions.length) return notFound();
    if (!Q || Q.g !== id) Q = { g: id, i: 0, picked: null, score: 0, end: false };
    const total = g.questions.length;
    if (Q.end) {
      const n = starsFor({ score: Q.score, total });
      return `<div class="top"><a class="back" href="#/">${I('x', 26, '#138A5E', 2.8)}Cerrar</a></div>${title('¡Terminaste!', cname(g))}
        <div class="score"><div class="circ">${I('star', 44, '#10261B', 2, '#10261B')}</div><div><p class="disp" style="font-size:28px;line-height:1.05">${Q.score} de ${total} bien</p><div class="stars" style="margin-top:6px">${stars(n)}</div></div></div>
        <div class="bar"><a class="btn" href="#/">Volver al inicio ${I('home', 28, '#10261B', 2.6)}</a><button class="btn sec" data-act="retry">Hacerla otra vez</button></div>`;
    }
    const q = g.questions[Q.i], opts = q.o.map((t, j) => ({ t, j })).filter(x => x.t.trim());
    const ok = Q.picked != null && Q.picked === q.c;
    const last = Q.i === total - 1;
    return `<div class="top"><a class="back" href="#/guia/${esc(id)}">${I('x', 26, '#138A5E', 2.8)}Salir</a><span class="pill">Pregunta ${Q.i + 1} de ${total}</span></div>
      <div class="pad" style="padding-top:14px"><div class="track l"><i style="width:${Math.round(Q.i / total * 100)}%"></i></div></div>
      <div class="pad" style="padding-top:20px"><h1 class="t" style="font-size:30px;line-height:1.12">${esc(q.q)}</h1></div>
      <div class="stack pad" style="padding-top:20px">${opts.map((x, k) => {
        const cls = Q.picked == null ? '' : x.j === q.c ? ' good' : x.j === Q.picked ? ' bad' : '';
        return `<button class="opt${cls}" data-act="pick" data-j="${x.j}"${Q.picked != null ? ' disabled' : ''}><span class="letter">${'ABC'[k]}</span><span class="grow">${esc(x.t)}</span>${cls === ' good' ? I('check', 28, '#10261B', 3.2) : cls === ' bad' ? I('x', 26, '#B0185A', 3) : ''}</button>`; }).join('')}
        ${Q.picked != null ? `<div class="fb ${ok ? 'good' : 'bad'}">${ok ? I('check', 30, '#10261B', 3.2) + '¡Muy bien!' : I('x', 30, '#B0185A', 3) + 'Casi. La respuesta es: ' + esc(q.o[q.c])}</div>` : ''}</div>
      ${Q.picked != null ? `<div class="bar"><button class="btn" data-act="next" data-g="${esc(id)}">${last ? 'Ver mi nota' : 'Siguiente'} ${I('arrow', 28, '#10261B', 2.6)}</button></div>` : ''}`;
  }

  function viewNotas() {
    const u = S.me(), gs = S.guides(), done = S.doneCount(u.id);
    const rows = gs.map(g => { const c = crop(g), p = S.progressOf(u.id, g.id), n = starsFor(p);
      return `<a class="card row" href="#/guia/${esc(g.id)}"><span class="ico" style="background:${c.bg};border-radius:50%">${c.ic(38)}</span><div class="grow"><b class="disp" style="font-size:24px;line-height:1.05">${esc(cname(g))}</b><p class="muted" style="font-size:16px">${p.score == null ? 'Aún no la has hecho' : p.score + ' de ' + p.total + ' respuestas'}</p></div><div class="stars">${n == null ? '' : stars(n)}</div></a>`; }).join('');
    return `${title('Mi nota', 'Así vas en cada guía')}<div class="score"><div class="circ">${I('star', 44, '#10261B', 2, '#10261B')}</div><div><p class="disp" style="font-size:28px;line-height:1.05">${done === gs.length && gs.length ? '¡Excelente!' : done ? '¡Vas muy bien!' : '¡Empieza hoy!'}</p><p style="font-size:18px;font-weight:700;color:#DDF3E4;margin-top:4px">${done} de ${gs.length} guías terminadas</p></div></div>
      <div class="stack pad" style="padding-top:16px">${rows}</div>${studentNav('n')}`;
  }

  function viewDuda(id) {
    const g = id && id !== '0' ? S.guide(id) : null, f = takeFlash();
    const list = S.myDoubts().map(d => `<div class="card"><p style="font-weight:800;font-size:18px">${esc(d.text)}</p>${d.answer ? `<p class="answer"><b>Profe:</b> ${esc(d.answer)}</p>` : `<p class="st warn" style="margin-top:6px">${I('clock', 18, '#B0185A', 2.6)}Esperando respuesta</p>`}</div>`).join('');
    return `${back(g ? '#/guia/' + esc(g.id) : '#/')}${title('Pregúntale al profe', g ? 'Sobre: ' + g.title : 'Escribe tu duda con tus palabras')}
      <form class="stack pad" data-form="duda" data-g="${esc(g ? g.id : '')}" style="padding-top:14px" novalidate>
        <textarea class="plain" name="t" rows="3" aria-label="Tu duda" placeholder="Escribe aquí tu pregunta"></textarea>
        <div id="msg" role="alert">${f}</div>
        <button class="btn" type="submit">Enviar ${I('send', 28, '#10261B', 2.6)}</button>
      </form>
      <h2 class="s">Tus dudas</h2><div class="stack pad">${list || '<p class="muted">Todavía no has preguntado nada.</p>'}</div>`;
  }

  // ---------- docente ----------
  function cell(p, g) {
    if (p.done) return `<td class="mc yes">${I('check', 18, '#138A5E', 3)}${p.score != null && p.total ? p.score + '/' + p.total : ''}</td>`;
    const n = g.tasks.filter((_, i) => p.tasks[i]).length;
    return n ? `<td class="mc mid">${n}/${g.tasks.length}</td>` : '<td class="mc none">—</td>';
  }

  function viewDocente() {
    const u = S.me(), st = S.students(), gs = S.guides();
    let done = 0, sc = 0, nq = 0;
    st.forEach(s => gs.forEach(g => { const p = S.progressOf(s.id, g.id); if (p.done) done++; if (p.score != null && p.total) { sc += p.score / p.total; nq++; } }));
    const pairs = st.length * gs.length, pct = pairs ? Math.round(done / pairs * 100) : 0, avg = nq ? Math.round(sc / nq * 100) + '%' : '—';
    const act = (href, ic, bg, col, label, badge) => `<a class="act" href="${href}"><span class="ib" style="background:${bg}">${I(ic, 26, col, 2.4)}</span>${label}${badge ? `<span class="badge" style="top:10px;right:12px" aria-label="${badge} dudas nuevas">${badge}</span>` : ''}</a>`;
    const stat = (b, l) => `<div class="stat"><b>${b}</b><span>${l}</span></div>`;
    const perGuide = gs.map(g => { const c = crop(g), n = st.filter(s => S.progressOf(s.id, g.id).done).length, p = st.length ? Math.round(n / st.length * 100) : 0;
      return `<div class="srow"><span class="ico" style="background:${c.bg};border-radius:50%;width:44px;height:44px">${c.ic(28)}</span><div class="grow"><b style="font-size:18px">${esc(g.title)}</b><div class="track l" style="height:10px;margin-top:4px"><i style="width:${p}%"></i></div></div><span class="st">${n} de ${st.length}</span></div>`; }).join('');
    const matrix = st.length && gs.length ? `<div class="mx"><table><thead><tr><th>Estudiante</th>${gs.map(g => `<th>${esc(cname(g))}</th>`).join('')}<th>Total</th></tr></thead><tbody>${st.map(s => `<tr><th scope="row">${esc(s.name)}</th>${gs.map(g => cell(S.progressOf(s.id, g.id), g)).join('')}<td class="mc"><b>${S.doneCount(s.id)}/${gs.length}</b></td></tr>`).join('')}</tbody></table></div>`
      : '<div class="empty" style="margin:0">Aún no hay estudiantes o guías. Crea el primero en "Crear estudiante".</div>';
    return `<div class="dhead"><div class="row" style="justify-content:space-between"><p style="font-size:17px;font-weight:700;color:#DDF3E4">Panel de administración</p>${logoutBtn.replace('class="ibtn sm"', 'class="ibtn sm" style="background:#0B5A3C;color:#F3F9EC;border-color:#0B5A3C"').replace(/#10261B/g, '#F3F9EC')}</div><h1 class="t">Hola, ${esc(first(u.name))}</h1>${statusChip()}</div>
      <div class="stats">${stat(st.length, 'Estudiantes')}${stat(gs.length, 'Guías')}${stat(S.pendingDoubts(), 'Dudas sin responder')}${stat(pct + '%', 'Guías terminadas')}${stat(avg, 'Nota promedio')}</div>
      <div class="acts">${act('#/d/guia/nueva', 'up', '#DDF3E4', '#138A5E', 'Subir una guía')}${act('#/d/alumnos', 'users', '#FFD9E5', '#B0185A', 'Crear estudiante')}${act('#/d/guias', 'task', '#FFF0A8', '#8A6200', 'Poner actividad')}${act('#/d/dudas', 'chat', '#DCEBF5', '#2A6FA3', 'Dudas', S.pendingDoubts())}</div>
      <div class="row" style="justify-content:space-between;padding:0 22px;flex-wrap:wrap"><h2 class="s" style="padding-left:0">Avance por estudiante</h2><button class="ibtn sm" data-act="csv">${I('up', 20, '#10261B', 2.4).replace('<svg ', '<svg style="transform:rotate(180deg)" ')}Bajar tabla (Excel)</button></div>
      <div class="pad">${matrix}</div>
      ${gs.length ? `<h2 class="s">Avance por guía</h2><div class="stack pad dgrid" style="gap:8px">${perGuide}</div>` : ''}${teacherNav('i')}`;
  }

  let cred = null;
  function viewAlumnos() {
    const f = takeFlash(), c = cred; cred = null;
    return `${title('Estudiantes', 'El usuario y la contraseña se arman solos')}
      <form class="stack pad" data-form="alumno" style="padding-top:14px" novalidate>
        <div class="field"><label for="nm">Nombre del estudiante</label><input id="nm" class="plain" name="n" autocomplete="off" placeholder="Ej: Luis Pérez"></div>
        <div id="msg" role="alert">${f}</div>
        ${c ? `<div class="ok">${I('check', 26, '#10261B', 3)} Listo. Anota estos datos y entrégaselos a ${esc(first(c.name))}.</div><div class="cred"><div><span class="muted">Usuario</span><b>${esc(c.username)}</b></div><div><span class="muted">Contraseña</span><b>${esc(c.password)}</b></div></div>` : ''}
        <button class="btn" type="submit">Crear cuenta ${I('plus', 28, '#10261B', 2.8)}</button>
      </form>
      <h2 class="s">Lista (${S.students().length})</h2><div class="stack pad dgrid" style="gap:8px">${S.students().map(s => `<div class="srow">${avatar(s.name, 'sav')}<div class="grow"><b style="font-size:18px">${esc(s.name)}</b><p class="muted" style="font-size:15px">${esc(s.username)} · ${S.doneCount(s.id)} de ${S.guides().length} guías</p></div><button class="ibtn sm" data-act="resetStu" data-id="${esc(s.id)}" aria-label="Reiniciar avance de ${esc(s.name)}">${I('refresh', 22, '#10261B', 2.4)}</button><button class="ibtn sm danger" data-act="delStu" data-id="${esc(s.id)}" aria-label="Eliminar a ${esc(s.name)}">${I('trash', 22, '#B0185A', 2.4)}</button></div>`).join('') || '<p class="muted">Aún no hay estudiantes.</p>'}</div>${teacherNav('a')}`;
  }

  function viewGuias() {
    const rows = S.guides().map(g => { const c = crop(g);
      return `<div class="card row"><span class="ico" style="background:${c.bg};border-radius:50%">${c.ic(36)}</span><div class="grow"><b style="font-size:20px;line-height:1.15">${esc(g.title)}</b><p class="muted" style="font-size:15px">${g.steps.length} pasos · ${g.tasks.length} tareas · ${g.questions.length} preguntas</p></div>
        <a class="ibtn sm" href="#/d/guia/${esc(g.id)}" aria-label="Editar ${esc(g.title)}">${I('pencil', 22, '#10261B', 2.4)}</a><button class="ibtn sm danger" data-act="delGuide" data-g="${esc(g.id)}" aria-label="Borrar ${esc(g.title)}">${I('trash', 22, '#B0185A', 2.4)}</button>${pdfUrl(g, 'guia') ? `<div class="row" style="flex-basis:100%;gap:8px"><a class="ibtn sm" href="${pdfUrl(g, 'guia')}" target="_blank" rel="noopener">${I('book', 20, '#10261B', 2.4)}Guía en PDF</a>${pdfUrl(g, 'plan') ? `<a class="ibtn sm" href="${pdfUrl(g, 'plan')}" target="_blank" rel="noopener">${I('book', 20, '#10261B', 2.4)}Plan de asistencia técnica</a>` : ''}</div>` : ''}</div>`; }).join('');
    return `${title('Guías', 'Pasos cortos, actividad y preguntas')}<div class="stack pad dgrid" style="padding-top:14px">${rows || '<div class="empty" style="margin:0">Aún no hay guías.</div>'}<a class="btn" href="#/d/guia/nueva">Nueva guía ${I('plus', 28, '#10261B', 2.8)}</a></div>${teacherNav('g')}`;
  }

  let D = null;
  function collect() {
    if (!D) return;
    const q = s => [...document.querySelectorAll(s)], one = (s) => document.querySelector(s);
    const t = one('[data-f="title"]'); if (!t) return;
    D.title = t.value;
    D.steps = q('[data-f="st"]').map(e => ({ t: e.value, d: one(`[data-f="sd"][data-i="${e.dataset.i}"]`).value }));
    D.tasks = q('[data-f="tk"]').map(e => e.value);
    D.questions = q('[data-f="q"]').map(e => { const i = e.dataset.i, c = one(`[data-f="c"][data-i="${i}"]:checked`);
      return { q: e.value, o: [0, 1, 2].map(j => one(`[data-f="o"][data-i="${i}"][data-j="${j}"]`).value), c: c ? +c.dataset.j : 0 }; });
  }

  function viewEditor(id) {
    if (!D || D._for !== id) {
      const g = id === 'nueva' ? { crop: 'platano', title: '', steps: [{ t: '', d: '' }], tasks: [''], questions: [] } : S.guide(id) && clone(S.guide(id));
      if (!g) return notFound();
      D = Object.assign(g, { _for: id });
    }
    const x = (a, i) => `<button type="button" class="ibtn sm danger" data-act="${a}" data-i="${i}" aria-label="Quitar">${I('trash', 22, '#B0185A', 2.4)}</button>`;
    return `${back('#/d/guias')}${title(D._for === 'nueva' ? 'Nueva guía' : 'Editar guía')}
      <form class="stack pad" data-form="guia" style="padding-top:14px" novalidate>
        <div class="field"><span style="font-size:18px;font-weight:800">Cultivo</span><div class="chips">${Object.keys(CROPS).map(k => `<button type="button" class="cropbtn${D.crop === k ? ' on' : ''}" data-act="crop" data-v="${k}" aria-pressed="${D.crop === k}">${CROPS[k].ic(34)}${k === 'limon' ? 'Limón' : CROPS[k].n}</button>`).join('')}</div></div>
        <div class="field"><label for="gt">Nombre de la guía</label><input id="gt" class="plain" data-f="title" value="${esc(D.title)}" placeholder="Ej: Cómo sembrar cacao"></div>
        <h2 class="disp" style="font-size:22px;font-weight:700">Pasos</h2>
        ${D.steps.map((s, i) => `<div class="blk"><div class="row"><span class="num" style="width:36px;height:36px;font-size:20px">${i + 1}</span><input class="mini" data-f="st" data-i="${i}" value="${esc(s.t)}" placeholder="Qué hay que hacer" aria-label="Paso ${i + 1}">${x('delStep', i)}</div><input class="mini" data-f="sd" data-i="${i}" value="${esc(s.d)}" placeholder="Detalle corto (opcional)" aria-label="Detalle del paso ${i + 1}"></div>`).join('')}
        <button type="button" class="btn sec" data-act="addStep">${I('plus', 24, '#2A6FA3', 2.8)}Añadir paso</button>
        <h2 class="disp" style="font-size:22px;font-weight:700">Actividad para casa</h2>
        ${D.tasks.map((t, i) => `<div class="row"><input class="mini" data-f="tk" data-i="${i}" value="${esc(t)}" placeholder="Tarea ${i + 1}" aria-label="Tarea ${i + 1}">${x('delTask', i)}</div>`).join('')}
        <button type="button" class="btn sec" data-act="addTask">${I('plus', 24, '#2A6FA3', 2.8)}Añadir tarea</button>
        <h2 class="disp" style="font-size:22px;font-weight:700">Autoevaluación</h2>
        ${D.questions.map((q, i) => `<div class="blk"><div class="row"><input class="mini" data-f="q" data-i="${i}" value="${esc(q.q)}" placeholder="Pregunta ${i + 1}" aria-label="Pregunta ${i + 1}">${x('delQ', i)}</div>
          <p class="muted" style="font-size:15px">Escribe las respuestas y marca la correcta:</p>
          ${[0, 1, 2].map(j => `<div class="row"><input class="rad" type="radio" name="c${i}" data-f="c" data-i="${i}" data-j="${j}" ${q.c === j ? 'checked' : ''} aria-label="Es la correcta"><input class="mini" data-f="o" data-i="${i}" data-j="${j}" value="${esc(q.o[j] || '')}" placeholder="Respuesta ${'ABC'[j]}" aria-label="Respuesta ${'ABC'[j]}"></div>`).join('')}</div>`).join('')}
        <button type="button" class="btn sec" data-act="addQ">${I('plus', 24, '#2A6FA3', 2.8)}Añadir pregunta</button>
        <div id="msg" role="alert"></div>
        <button class="btn" type="submit">Guardar guía ${I('check', 28, '#10261B', 3)}</button>
      </form>${teacherNav('g')}`;
  }

  function viewDudasDoc() {
    const rows = S.allDoubts().map(d => { const g = d.guide_id ? S.guide(d.guide_id) : null, nm = S.nameOf(d.user_id);
      return `<div class="card"><div class="row">${avatar(nm, 'sav')}<div class="grow"><b style="font-size:18px">${esc(nm)}</b><p class="muted" style="font-size:14px">${g ? esc(cname(g)) + ' · ' : ''}${new Date(d.created_at).toLocaleDateString('es-CO', { day: 'numeric', month: 'short' })}</p></div>${d.answer ? `<span class="st" style="color:#0B4A32">${I('check', 16, '#138A5E', 3)}Respondida</span>` : `<span class="pill" style="background:var(--pink);color:#fff;padding:2px 10px;font-size:14px">Nueva</span>`}<button class="ibtn sm danger" data-act="delDoubt" data-id="${esc(d.id)}" aria-label="Borrar duda">${I('trash', 20, '#B0185A', 2.4)}</button></div>
        <p style="font-size:19px;font-weight:700;line-height:1.3;margin-top:8px">${esc(d.text)}</p>
        ${d.answer ? `<p class="answer"><b>Tu respuesta:</b> ${esc(d.answer)}</p>` : `<form data-form="answer" data-id="${esc(d.id)}" class="row" style="margin-top:8px" novalidate><input class="mini" name="a" placeholder="Escribe tu respuesta…" aria-label="Respuesta"><button class="ibtn" type="submit" style="min-height:52px;background:var(--lime)">Enviar</button></form>`}</div>`; }).join('');
    return `${title('Dudas', S.pendingDoubts() ? S.pendingDoubts() + ' esperan respuesta' : 'No hay dudas pendientes')}<div class="stack pad dgrid" style="padding-top:14px">${rows || '<div class="empty" style="margin:0">Aún no hay dudas.</div>'}</div>${teacherNav('d')}`;
  }

  // ---------- rutas ----------
  const STABLE = /^\/(login|duda|d\/alumnos|d\/guia\/|d\/dudas)/; // pantallas con formularios: no se redibujan solas
  let lastHash = null;

  function route() {
    const h = location.hash.replace(/^#/, '') || '/', u = S.me(), seg = h.split('/'), a = seg[1], b = seg[2], c = seg[2] === undefined ? '' : seg.slice(2).join('/');
    if (!u) return h === '/login' ? viewLogin() : go('/login');
    if (h === '/login') return go('/');
    if (u.role === 'docente') {
      if (a !== 'd') return go('/d');
      if (!b) return viewDocente();
      if (b === 'alumnos') return viewAlumnos();
      if (b === 'guias') return viewGuias();
      if (b === 'guia' && seg[3]) return viewEditor(seg[3]);
      if (b === 'dudas') return viewDudasDoc();
      return notFound();
    }
    if (a === 'd') return go('/');
    if (!a) return viewHome();
    if (a === 'tareas') return viewTareas();
    if (a === 'notas') return viewNotas();
    if (a === 'guia') return viewGuia(b);
    if (a === 'actividad') return viewActividad(b);
    if (a === 'quiz') return viewQuiz(b);
    if (a === 'duda') return viewDuda(b);
    return notFound();
  }
  function go(p) { location.replace('#' + p); return null; }

  function render(force) {
    const h = location.hash.replace(/^#/, '') || '/';
    const ae = document.activeElement;
    if (!force && lastHash === h && ae && /^(INPUT|TEXTAREA)$/.test(ae.tagName)) return; // no molestar mientras escribe
    if (!/^\/d\/guia\//.test(h)) D = null;
    if (!/^\/quiz\//.test(h)) Q = null;
    const html = route();
    if (html == null) return;
    document.body.className = !S.me() ? 'lg' : S.me().role === 'docente' ? 'adm' : 'stu';
    app.className = /class="(bar|nav)"/.test(html) ? '' : 'nopad';
    app.innerHTML = html;
    if (lastHash !== h) window.scrollTo(0, 0);
    lastHash = h;
    markPdfs();
  }
  function markPdfs() {
    const bs = [...document.querySelectorAll('[data-pdf]')]; if (!bs.length || !window.caches) return;
    caches.open('cultivapp-pdf').then(c => bs.forEach(b => c.match(b.dataset.pdf).then(r => { if (r) { b.textContent = 'Guardada'; b.disabled = true; } })));
  }

  // ---------- eventos ----------
  const msg = (t, cls) => { const m = document.getElementById('msg'); if (m) m.innerHTML = t ? `<div class="${cls || 'err'}">${esc(t)}</div>` : ''; };
  const busy = (form, on) => { const b = form.querySelector('[type=submit]'); if (b) b.disabled = on; };

  async function doLogin(u, p, form) {
    if (form) busy(form, true); msg('');
    try { await S.login(u, p); location.hash = '#/'; render(true); }
    catch (e) { msg(e.message); if (form) busy(form, false); }
  }

  const ACT = {
    eye(el) { const i = document.getElementById('p'); i.type = i.type === 'password' ? 'text' : 'password'; el.setAttribute('aria-label', i.type === 'password' ? 'Mostrar contraseña' : 'Ocultar contraseña'); },
    demo(el) { doLogin(el.dataset.u, el.dataset.p); },
    sync() { S.sync(); },
    async logout() { await S.logout(); location.hash = '#/login'; render(true); },
    task(el) { const g = S.guide(el.dataset.g), i = +el.dataset.i; S.setTask(g.id, i, !S.progressOf(S.me().id, g.id).tasks[i]); render(true); },
    finish(el) { S.saveQuiz(el.dataset.g, 0, 0); location.hash = '#/'; },
    pick(el) { const g = S.guide(Q.g), q = g.questions[Q.i], j = +el.dataset.j; Q.picked = j; if (j === q.c) Q.score++; render(true); },
    next(el) { const g = S.guide(el.dataset.g); if (Q.i >= g.questions.length - 1) { Q.end = true; S.saveQuiz(g.id, Q.score, g.questions.length); } else { Q.i++; Q.picked = null; } render(true); },
    retry() { Q = null; render(true); },
    delGuide(el) { const g = S.guide(el.dataset.g); if (g && confirm('¿Borrar la guía "' + g.title + '"?')) { S.deleteGuide(g.id); render(true); } },
    crop(el) { collect(); D.crop = el.dataset.v; render(true); },
    addStep() { collect(); D.steps.push({ t: '', d: '' }); render(true); },
    addTask() { collect(); D.tasks.push(''); render(true); },
    addQ() { collect(); D.questions.push({ q: '', o: ['', '', ''], c: 0 }); render(true); },
    delStep(el) { collect(); D.steps.splice(+el.dataset.i, 1); render(true); },
    delTask(el) { collect(); D.tasks.splice(+el.dataset.i, 1); render(true); },
    async savepdf(el) {
      if (!navigator.onLine) { el.textContent = 'Necesitas internet'; return; }
      el.disabled = true; el.textContent = 'Guardando…';
      try { await (await caches.open('cultivapp-pdf')).add(el.dataset.u); el.textContent = 'Guardada'; }
      catch (e) { el.disabled = false; el.textContent = 'No se pudo. Reintentar'; }
    },
    csv() { const url = URL.createObjectURL(new Blob([S.exportCSV()], { type: 'text/csv;charset=utf-8' })), l = document.createElement('a'); l.href = url; l.download = 'avance-cultivapp.csv'; l.click(); setTimeout(() => URL.revokeObjectURL(url), 1000); },
    resetStu(el) { if (confirm('¿Borrar todo el avance de ' + S.nameOf(el.dataset.id) + '? No se puede deshacer.')) { S.resetProgress(el.dataset.id); render(true); } },
    delStu(el) { if (confirm('¿Eliminar a ' + S.nameOf(el.dataset.id) + ' con su avance y sus dudas? No se puede deshacer.')) { S.deleteStudent(el.dataset.id); render(true); } },
    delDoubt(el) { if (confirm('¿Borrar esta duda?')) { S.deleteDoubt(el.dataset.id); render(true); } },
    delQ(el) { collect(); D.questions.splice(+el.dataset.i, 1); render(true); }
  };

  const FORM = {
    login(f) { doLogin(f.u.value, f.p.value, f); },
    duda(f) {
      try { S.addDoubt(f.dataset.g, f.t.value); flash = `<div class="ok">${I('check', 26, '#10261B', 3)} Enviada.${S.REMOTE && !navigator.onLine ? ' Se enviará cuando tengas internet.' : ''}</div>`; render(true); }
      catch (e) { msg(e.message); }
    },
    async alumno(f) {
      busy(f, true); msg('');
      try { cred = await S.createStudent(f.n.value); render(true); }
      catch (e) { msg(e.message); busy(f, false); }
    },
    answer(f) { try { S.answerDoubt(f.dataset.id, f.a.value); render(true); } catch (e) { msg(e.message); } },
    guia(f) {
      collect();
      const steps = D.steps.filter(s => s.t.trim()).map(s => ({ t: s.t.trim(), d: s.d.trim() }));
      if (!D.title.trim()) return msg('Ponle un nombre a la guía.');
      if (!steps.length) return msg('Escribe al menos un paso.');
      const questions = [];
      for (const q of D.questions) {
        if (!q.q.trim()) continue;
        const keep = q.o.map((t, j) => ({ t: t.trim(), j })).filter(x => x.t);
        if (keep.length < 2) return msg('Cada pregunta necesita al menos 2 respuestas.');
        const c = keep.findIndex(x => x.j === q.c);
        questions.push({ q: q.q.trim(), o: keep.map(x => x.t), c: c < 0 ? 0 : c });
      }
      const g = { id: D._for === 'nueva' ? undefined : D._for, crop: D.crop, title: D.title.trim(), steps, tasks: D.tasks.map(t => t.trim()).filter(Boolean), questions, created_at: D.created_at };
      S.saveGuide(g); D = null; location.hash = '#/d/guias';
    }
  };

  document.addEventListener('click', e => { const el = e.target.closest('[data-act]'); if (el && ACT[el.dataset.act]) ACT[el.dataset.act](el); });
  document.addEventListener('submit', e => { const f = e.target.closest('[data-form]'); if (f) { e.preventDefault(); FORM[f.dataset.form](f); } });
  window.addEventListener('hashchange', () => render());
  window.addEventListener('online', () => { S.sync(); render(); });
  window.addEventListener('offline', () => render());
  S.subscribe(() => render());

  render(true);
  if (S.me() && S.REMOTE) S.sync();
  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) navigator.serviceWorker.register('sw.js').catch(() => {});
})();
