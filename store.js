// Datos de CultivApp: guardado en el celular + sincronización con Supabase (si está configurado).
(function () {
  const C = window.CULTIVAPP || {};
  const REMOTE = !!(C.SUPABASE_URL && C.SUPABASE_ANON_KEY);
  const KEY = REMOTE ? 'cultivapp.nube.v1' : 'cultivapp.v1'; // los datos de la demostración no se mezclan con los de la nube
  const listeners = [];
  const uuid = () => 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => {
    const r = (Math.random() * 16) | 0;
    return (c === 'x' ? r : (r & 3) | 8).toString(16);
  });

  // guía de ejemplo armada a partir de guias/cafe-guia.pdf
  const cafeGuide = () => ({ id: 'g-cafe', crop: 'cafe', title: 'El café: un viaje que comenzó con una semilla',
    steps: [['Conoce la historia', 'La leyenda cuenta que nació en Etiopía'], ['Integra a los jóvenes', 'Experiencia de la familia más ideas nuevas'], ['Cuida la calidad', 'Desde la variedad hasta el secado del grano'], ['Genera valor', 'Transforma, diferencia y vende mejor'], ['Lleva las cuentas', 'Anota costos, ingresos y gastos'], ['Trabaja seguro', 'Identifica los peligros de la finca']].map(([t, d]) => ({ t, d })),
    tasks: ['Escribe un reto de la caficultura de tu territorio', 'Escribe una oportunidad que ese reto puede generar', 'Propón una solución que pueda aportar un joven'],
    questions: [{ q: 'Según la leyenda, ¿quién descubrió el café?', o: ['Kaldi, un pastor de cabras', 'Un comerciante de Europa', 'Un barista'], c: 0 },
      { q: '¿De qué depende la calidad del café?', o: ['De muchas decisiones en la finca', 'Solo de la suerte', 'Solo del empaque'], c: 0 },
      { q: '¿Qué ayuda a saber si la finca es rentable?', o: ['Anotar ingresos y gastos', 'Sembrar sin planear', 'No llevar cuentas'], c: 0 }] });

  // ---------- estado guardado ----------
  let S = null;
  try { S = JSON.parse(localStorage.getItem(KEY)); } catch (e) { /* estado dañado: se vuelve a crear */ }
  if (!S) {
    S = { session: null, users: [], guides: [], progress: {}, doubts: [], profiles: [], outbox: [], lastSync: null };
    if (!REMOTE) seed();
    save();
  }
  // quien ya tenía la demostración recibe la guía de café una sola vez (si la borra, no vuelve)
  if (!REMOTE && !S.cafe) { if (!S.guides.some(g => g.id === 'g-cafe')) S.guides.push(cafeGuide()); S.cafe = 1; save(); }
  let syncing = false;

  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* sin espacio: se sigue en memoria */ } }
  function emit() { listeners.forEach(f => f()); }

  // ---------- datos de ejemplo (solo modo demostración) ----------
  function seed() {
    S.users = [
      { id: 'u-profe', username: 'profe', password: 'profe123', name: 'Profe Claudia', role: 'docente' },
      { id: 'u-maria', username: 'maria.rios', password: 'finca2026', name: 'María Ríos', role: 'estudiante' },
      { id: 'u-juan', username: 'juan.gomez', password: 'finca2026', name: 'Juan Gómez', role: 'estudiante' },
      { id: 'u-ana', username: 'ana.londono', password: 'finca2026', name: 'Ana Londoño', role: 'estudiante' }
    ];
    const g = (id, crop, title, steps, tasks, questions) => ({ id, crop, title, steps: steps.map(([t, d]) => ({ t, d })), tasks, questions: questions.map(([q, o, c]) => ({ q, o, c })) });
    S.guides = [
      g('g-platano', 'platano', 'Cómo sembrar plátano',
        [['Escoge un buen colino', 'Sano y sin manchas'], ['Haz un hoyo', 'Del tamaño de tu mano'], ['Siembra y tapa', 'Con el colino derecho'], ['Riega poquito', 'Sin encharcar la tierra']],
        ['Escoge 3 colinos sanos', 'Haz el hoyo', 'Siembra y riega'],
        [['¿Cómo debe ser un buen colino?', ['Sano y sin manchas', 'Con la hoja amarilla', 'Con el tallo podrido'], 0],
         ['¿Cómo debe estar la tierra después de regar?', ['Húmeda, sin encharcar', 'Muy seca', 'Llena de agua'], 0]]),
      g('g-cacao', 'cacao', 'Cómo sembrar cacao',
        [['Busca sombra', 'El cacao crece bajo árboles'], ['Escoge la semilla', 'De una mazorca sana y madura'], ['Siembra en bolsa', 'Con tierra negra'], ['Cuida la plántula', 'Riega poquito cada día']],
        ['Busca el lugar con sombra', 'Llena las bolsas con tierra', 'Siembra las semillas'],
        [['¿Dónde crece mejor el cacao?', ['Bajo una sombra suave', 'A pleno sol sin árboles', 'En tierra encharcada'], 0],
         ['¿De qué mazorca sacamos la semilla?', ['Sana y madura', 'Seca y rota', 'Verde y pequeña'], 0]]),
      g('g-limon', 'limon', 'Cómo sembrar limón Tahití',
        [['Escoge el arbolito', 'Injertado y sano'], ['Haz un hoyo grande', 'Más hondo que la bolsa'], ['Siembra con cuidado', 'Sin tapar el injerto'], ['Abona y riega', 'Con abono orgánico']],
        ['Escoge un arbolito sano', 'Haz el hoyo y siembra', 'Pon abono y riega'],
        [['¿Qué no se debe tapar con tierra?', ['El punto del injerto', 'La raíz', 'El abono'], 0],
         ['¿Qué abono es mejor para empezar?', ['Orgánico', 'Ninguno', 'Basura plástica'], 0]])
    ];
    S.guides.push(cafeGuide());
    const done = (n, score) => ({ tasks: Array(n).fill(true), score, total: 2, done: true });
    S.progress = {
      'u-maria': { 'g-platano': done(3, 2), 'g-cacao': { tasks: [true, true, false], score: null, total: null, done: false } },
      'u-juan': { 'g-platano': { tasks: [true, false, false], score: null, total: null, done: false } },
      'u-ana': { 'g-platano': done(3, 2), 'g-cacao': done(3, 1), 'g-limon': done(3, 2) }
    };
    S.doubts = [
      { id: 'd1', user_id: 'u-juan', guide_id: 'g-cacao', text: '¿Qué hago si la mata se pone amarilla?', answer: null, created_at: new Date(Date.now() - 3600e3).toISOString() },
      { id: 'd2', user_id: 'u-maria', guide_id: 'g-platano', text: '¿Cuántos días tarda en nacer el colino?', answer: null, created_at: new Date().toISOString() },
      { id: 'd3', user_id: 'u-ana', guide_id: 'g-limon', text: '¿Cuánta agua le echo al limón?', answer: 'Un balde pequeño cada dos días.', created_at: new Date(Date.now() - 864e5).toISOString() }
    ];
  }

  // ---------- Supabase (REST directo, sin librerías) ----------
  const H = (token, extra) => Object.assign({ apikey: C.SUPABASE_ANON_KEY, Authorization: 'Bearer ' + (token || C.SUPABASE_ANON_KEY), 'Content-Type': 'application/json' }, extra);

  async function refresh() {
    const r = await fetch(C.SUPABASE_URL + '/auth/v1/token?grant_type=refresh_token', { method: 'POST', headers: H(), body: JSON.stringify({ refresh_token: S.session.refresh }) });
    if (!r.ok) { const e = new Error('Tu sesión venció. Sal y entra otra vez con internet.'); e.status = 401; throw e; }
    const j = await r.json();
    S.session.token = j.access_token; S.session.refresh = j.refresh_token; save();
  }

  async function rest(path, opt) {
    opt = opt || {};
    const go = () => fetch(C.SUPABASE_URL + '/rest/v1/' + path, { method: opt.method || 'GET', headers: H(S.session.token, opt.prefer ? { Prefer: opt.prefer } : {}), body: opt.body ? JSON.stringify(opt.body) : undefined });
    let r = await go();
    if (r.status === 401) { await refresh(); r = await go(); }
    if (!r.ok) { const e = new Error((await r.text()) || String(r.status)); e.status = r.status; throw e; }
    const t = await r.text();
    return t ? JSON.parse(t) : null;
  }

  const CONFLICT = { guides: 'id', progress: 'user_id,guide_id', doubts: 'id' };
  function push(op) {
    if (op.t === 'upsert') return rest(op.table + '?on_conflict=' + CONFLICT[op.table], { method: 'POST', body: op.row, prefer: 'resolution=merge-duplicates,return=minimal' });
    if (op.t === 'patch') return rest(op.table + '?id=eq.' + op.id, { method: 'PATCH', body: op.row, prefer: 'return=minimal' });
    if (op.t === 'del') return rest(op.table + '?' + (op.match || 'id=eq.' + op.id), { method: 'DELETE', prefer: 'return=minimal' });
  }

  function queue(op) {
    if (!REMOTE || !S.session) return;
    op.owner = S.session.id;
    op.key = op.t + ':' + op.table + ':' + (op.id || (op.row && (op.row.id || op.row.user_id + op.row.guide_id)));
    S.outbox = S.outbox.filter(o => o.key !== op.key);
    S.outbox.push(op);
    save();
    sync();
  }

  async function sync() {
    if (!REMOTE || !S.session) return { ok: false };
    if (!navigator.onLine) return { ok: false, offline: true };
    if (syncing) return { ok: false, busy: true };
    syncing = true; emit();
    let out = { ok: true };
    try {
      const mine = S.outbox.filter(o => o.owner === S.session.id);
      for (const op of mine) {
        try { await push(op); } catch (e) {
          if (!e.status || e.status === 401 || e.status >= 500 || e.status === 408 || e.status === 429) throw e;
          // error 4xx: la nube rechazó este cambio, se descarta para no bloquear los demás
        }
        S.outbox = S.outbox.filter(o => o !== op); save();
      }
      S.guides = await rest('guides?select=*&order=created_at');
      const teacher = S.session.role === 'docente', me = S.session.id;
      const pq = teacher ? 'progress?select=*' : 'progress?select=*&user_id=eq.' + me;
      const dq = teacher ? 'doubts?select=*&order=created_at.desc' : 'doubts?select=*&order=created_at.desc&user_id=eq.' + me;
      const [pr, db] = await Promise.all([rest(pq), rest(dq)]);
      if (teacher) S.profiles = await rest('profiles?select=*&role=eq.estudiante&order=name');
      const inOutbox = new Set(S.outbox.map(o => o.key));
      S.progress = {};
      pr.forEach(r => { (S.progress[r.user_id] = S.progress[r.user_id] || {})[r.guide_id] = { tasks: r.tasks || [], score: r.score, total: r.total, done: r.done }; });
      S.outbox.filter(o => o.table === 'progress' && o.t === 'upsert').forEach(o => { (S.progress[o.row.user_id] = S.progress[o.row.user_id] || {})[o.row.guide_id] = { tasks: o.row.tasks, score: o.row.score, total: o.row.total, done: o.row.done }; });
      S.doubts = db.concat(S.doubts.filter(d => inOutbox.has('upsert:doubts:' + d.id) && !db.some(x => x.id === d.id)));
      S.lastSync = Date.now(); save();
    } catch (e) { out = { ok: false, error: e.message }; }
    syncing = false; emit();
    return out;
  }

  // ---------- sesión ----------
  async function login(username, password) {
    username = (username || '').trim().toLowerCase();
    if (!username || !password) throw new Error('Escribe tu usuario y tu contraseña.');
    if (!REMOTE) {
      const u = S.users.find(x => x.username === username && x.password === password);
      if (!u) throw new Error('Usuario o contraseña incorrectos.');
      S.session = { id: u.id, username: u.username, name: u.name, role: u.role }; save(); emit();
      return S.session;
    }
    let r;
    try { r = await fetch(C.SUPABASE_URL + '/auth/v1/token?grant_type=password', { method: 'POST', headers: H(), body: JSON.stringify({ email: username + '@' + C.EMAIL_DOMAIN, password }) }); }
    catch (e) { throw new Error('Necesitas internet para entrar la primera vez.'); }
    if (!r.ok) throw new Error('Usuario o contraseña incorrectos.');
    const j = await r.json();
    const sess = { id: j.user.id, token: j.access_token, refresh: j.refresh_token, username };
    S.session = sess;
    try {
      const p = await rest('profiles?select=*&id=eq.' + sess.id);
      if (!p || !p[0]) throw new Error('Esta cuenta no tiene perfil. Pídele ayuda al profe.');
      sess.name = p[0].name; sess.role = p[0].role;
    } catch (e) { S.session = null; throw e; }
    save();
    sync();
    return S.session;
  }

  async function logout() {
    if (REMOTE && S.outbox.length && navigator.onLine) await sync();
    S.session = null; S.profiles = []; if (REMOTE) { S.doubts = []; S.progress = {}; }
    save(); emit();
  }

  // ---------- consultas ----------
  const me = () => S.session;
  const guides = () => S.guides;
  const guide = id => S.guides.find(g => g.id === id);
  const students = () => (REMOTE ? S.profiles : S.users.filter(u => u.role === 'estudiante'));
  const blank = () => ({ tasks: [], score: null, total: null, done: false });
  const progressOf = (uid, gid) => ((S.progress[uid] || {})[gid]) || blank();
  const doneCount = uid => S.guides.filter(g => progressOf(uid, g.id).done).length;
  const myDoubts = () => S.doubts.filter(d => d.user_id === S.session.id);
  const nameOf = uid => { const u = students().find(s => s.id === uid); return u ? u.name : 'Estudiante'; };
  const isDone = (g, p) => (!g.tasks.length || (p.tasks.length >= g.tasks.length && g.tasks.every((_, i) => p.tasks[i]))) && (!g.questions.length || p.score != null);

  // ---------- acciones del estudiante ----------
  function saveProgress(gid, p) {
    const uid = S.session.id;
    (S.progress[uid] = S.progress[uid] || {})[gid] = p;
    save();
    queue({ t: 'upsert', table: 'progress', row: { user_id: uid, guide_id: gid, tasks: p.tasks, score: p.score, total: p.total, done: p.done, updated_at: new Date().toISOString() } });
    emit();
  }
  function setTask(gid, i, val) {
    const g = guide(gid), p = Object.assign(blank(), progressOf(S.session.id, gid));
    p.tasks = g.tasks.map((_, k) => (k === i ? !!val : !!p.tasks[k]));
    p.done = isDone(g, p);
    saveProgress(gid, p);
  }
  function saveQuiz(gid, score, total) {
    const g = guide(gid), p = Object.assign(blank(), progressOf(S.session.id, gid));
    p.score = score; p.total = total; p.done = isDone(g, p);
    saveProgress(gid, p);
  }
  function addDoubt(gid, text) {
    text = (text || '').trim();
    if (!text) throw new Error('Escribe tu duda primero.');
    const d = { id: uuid(), user_id: S.session.id, guide_id: gid || null, text, answer: null, created_at: new Date().toISOString() };
    S.doubts.unshift(d); save();
    queue({ t: 'upsert', table: 'doubts', row: { id: d.id, user_id: d.user_id, guide_id: d.guide_id, text: d.text } });
    emit();
  }

  // ---------- acciones del docente ----------
  function answerDoubt(id, text) {
    text = (text || '').trim();
    if (!text) throw new Error('Escribe la respuesta primero.');
    const d = S.doubts.find(x => x.id === id);
    d.answer = text; d.answered_at = new Date().toISOString(); save();
    queue({ t: 'patch', table: 'doubts', id, row: { answer: d.answer, answered_at: d.answered_at } });
    emit();
  }
  function saveGuide(g) {
    if (!g.id) g.id = uuid();
    g.created_at = g.created_at || new Date().toISOString();
    const i = S.guides.findIndex(x => x.id === g.id);
    if (i >= 0) S.guides[i] = g; else S.guides.push(g);
    save();
    queue({ t: 'upsert', table: 'guides', row: { id: g.id, crop: g.crop, title: g.title, steps: g.steps, tasks: g.tasks, questions: g.questions } });
    emit();
    return g;
  }
  function deleteGuide(id) {
    S.guides = S.guides.filter(g => g.id !== id); save();
    queue({ t: 'del', table: 'guides', id });
    emit();
  }

  function resetProgress(uid) {
    delete S.progress[uid]; save();
    queue({ t: 'del', table: 'progress', id: uid, match: 'user_id=eq.' + uid });
    emit();
  }
  function deleteStudent(uid) {
    S.profiles = S.profiles.filter(p => p.id !== uid); S.users = S.users.filter(u => u.id !== uid);
    delete S.progress[uid]; S.doubts = S.doubts.filter(d => d.user_id !== uid); save();
    queue({ t: 'del', table: 'profiles', id: uid });
    emit();
  }
  function deleteDoubt(id) {
    S.doubts = S.doubts.filter(d => d.id !== id); save();
    queue({ t: 'del', table: 'doubts', id });
    emit();
  }
  // tabla de avance para Excel (separador ; y BOM para que abra bien en español)
  function exportCSV() {
    const q = v => '"' + String(v == null ? '' : v).replace(/"/g, '""') + '"', gs = S.guides;
    const head = ['Estudiante', 'Usuario'].concat(...gs.map(g => [g.title + ' (tareas)', g.title + ' (nota)'])).concat('Guías terminadas');
    const rows = students().map(s => [s.name, s.username].concat(...gs.map(g => { const p = progressOf(s.id, g.id); return [p.tasks.filter(Boolean).length + '/' + g.tasks.length, p.score == null ? '' : p.score + '/' + p.total]; })).concat(doneCount(s.id) + '/' + gs.length));
    return '\ufeff' + [head].concat(rows).map(r => r.map(q).join(';')).join('\r\n');
  }

  const slug = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z\s]/g, '').trim().split(/\s+/).filter(Boolean);
  function uniqueUsername(name) {
    const w = slug(name);
    if (!w.length) throw new Error('Escribe el nombre del estudiante.');
    const base = w.length > 1 ? w[0] + '.' + w[w.length - 1] : w[0];
    const taken = new Set(students().map(s => s.username).concat(S.users.map(u => u.username)));
    let u = base, n = 2;
    while (taken.has(u)) u = base + n++;
    return u;
  }
  async function createStudent(name) {
    name = (name || '').trim();
    const username = uniqueUsername(name);
    const password = 'finca' + (1000 + Math.floor(Math.random() * 9000));
    if (!REMOTE) {
      S.users.push({ id: uuid(), username, password, name, role: 'estudiante' }); save(); emit();
      return { username, password, name };
    }
    if (!navigator.onLine) throw new Error('Para crear estudiantes necesitas internet.');
    const email = username + '@' + C.EMAIL_DOMAIN;
    const r = await fetch(C.SUPABASE_URL + '/auth/v1/signup', { method: 'POST', headers: H(), body: JSON.stringify({ email, password }) });
    const j = await r.json().catch(() => ({}));
    if (!r.ok || !j.access_token) throw new Error('No se pudo crear la cuenta. En Supabase, apaga "Confirm email" y prende "Allow new users to sign up".');
    // el perfil lo guarda el docente con su propia sesión
    try { await rest('profiles', { method: 'POST', body: { id: j.user.id, username, name, role: 'estudiante' }, prefer: 'return=minimal' }); }
    catch (e) { throw new Error('La cuenta se creó pero no se pudo guardar el perfil.'); }
    S.profiles.push({ id: j.user.id, username, name, role: 'estudiante' }); save(); emit();
    return { username, password, name };
  }

  window.Store = {
    REMOTE, uuid, subscribe: f => listeners.push(f), sync, login, logout,
    me, guides, guide, students, progressOf, doneCount, myDoubts, nameOf, isDone,
    allDoubts: () => S.doubts.slice().sort((a, b) => (a.answer ? 1 : 0) - (b.answer ? 1 : 0) || b.created_at.localeCompare(a.created_at)),
    pendingDoubts: () => S.doubts.filter(d => !d.answer).length,
    pending: () => (S.session ? S.outbox.filter(o => o.owner === S.session.id).length : 0),
    isSyncing: () => syncing, lastSync: () => S.lastSync,
    setTask, saveQuiz, addDoubt, answerDoubt, saveGuide, deleteGuide, createStudent, resetProgress, deleteStudent, deleteDoubt, exportCSV
  };
})();
