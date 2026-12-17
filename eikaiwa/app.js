/* =========================================================
   えいかいわコース
   - ステップは ../study/js/conversation.js の CONV_STEPS（年少〜中3 の 45ステップ）＋ hs.js（高1〜高3 の 30ステップ）＝ 75ステップ
   - だれが やるかは まなびポイント（KidsPoints）の 子どもを つかう（いりぐちで えらんだ子）
   - 1つの ひょうげん・やりとりを せいかいすると「おぼえた」で、もう 出さない。ぜんぶ おぼえたら つぎの ステップへ
   - まちがえた ものは「まちがいノート」(p.miss) に入り、せいかいするまで つぎの レッスンで また出る
   - せいかい 1もん = 3ポイント（KidsPoints.answers。じかんには かんけいなし）
   ========================================================= */
(function () {
  'use strict';
  const STEPS = window.CONV_STEPS || [];
  const START = window.CONV_START || [0, 0, 0, 0, 0, 1, 3, 5, 7, 15, 25, 35];
  const KP = window.KidsPoints || null;
  const KEY = 'eikaiwa:v1';
  const MASTER = 1;          // 1回 せいかいで おぼえた（せいかいした もんだいは もう 出さない）
  const RECENT = 10 * 60 * 1000; // おさらいでも 10ぷん いないに 出した ものは 出さない
  const QN = 10;             // 1レッスンの もんだい数
  const HUB = 'https://yusandonatural.github.io/idea-/kids/';
  const GRADES = ['年少', '年中', '年長', '小1', '小2', '小3', '小4', '小5', '小6', '中1', '中2', '中3', '高1', '高2', '高3'];
  // ステップの まとまり（g = 目安の学年 0〜13。11〜13 は 高1〜高3）
  const BANDS = [
    { name: 'はじめての えいご', sub: 'ようじ〜小学校', test: (g) => g <= 7, color: '#38a169' },
    { name: '中学1年', sub: 'じこしょうかい・ふだんの こと', test: (g) => g === 8, color: '#3182ce' },
    { name: '中学2年', sub: 'よてい・くらべる・いけん', test: (g) => g === 9, color: '#805ad5' },
    { name: '中学3年', sub: 'けいけん・せつめい・はなしあい', test: (g) => g === 10, color: '#d53f8c' },
    { name: '高校1年', sub: 'ざつだん・あいづち・ちゅうもん', test: (g) => g === 11, color: '#dd6b20' },
    { name: '高校2年', sub: 'りょこう・ていあん・オンライン', test: (g) => g === 12, color: '#319795' },
    { name: '高校3年', sub: 'はっぴょう・めんせつ・ディベート', test: (g) => g >= 13, color: '#2d3748' },
  ];
  const bandOf = (st) => BANDS.findIndex((b) => b.test(st.g));

  // ---------- ほぞん ----------
  let S;
  try { S = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { S = {}; }
  S.kids = S.kids || {};
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* なし */ } }

  // ---------- だれ？ ----------
  const LOCAL = { id: 'local', name: 'わたし', icon: '🙂' };
  function kids() { return KP ? KP.kids() : [LOCAL]; }
  function picked() {
    if (!KP) return LOCAL;
    try {
      const id = sessionStorage.getItem('kids-hub:picked');
      const k = id && KP.kids().find((x) => x.id === id);
      return k || null;
    } catch (e) { return null; }
  }
  function choose(k) {
    if (KP) { KP.setCurrent(k.id); try { sessionStorage.setItem('kids-hub:picked', k.id); } catch (e) { /* なし */ } }
    me = k;
    route();
  }
  let me = picked();
  const prog = () => S.kids[me.id];

  // ---------- べんり ----------
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const pick = (a) => a[Math.floor(Math.random() * a.length)];
  const app = $('#app');
  function render(html) { app.innerHTML = html; window.scrollTo(0, 0); }
  const today = () => { const d = new Date(); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; };

  // ---------- おと ----------
  let voice = null;
  function pickVoice() {
    if (!window.speechSynthesis) return;
    const vs = speechSynthesis.getVoices().filter((v) => /^en[-_]/i.test(v.lang));
    voice = vs.find((v) => /Samantha|Google US|Jenny|Aria/i.test(v.name)) || vs.find((v) => /en[-_]US/i.test(v.lang)) || vs[0] || null;
  }
  if (window.speechSynthesis) { pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; }
  function say(text, slow) {
    if (!window.speechSynthesis) return;
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'en-US'; if (voice) u.voice = voice;
    u.rate = slow ? 0.7 : 0.9;
    speechSynthesis.speak(u);
  }
  let actx = null;
  function tone(ok) {
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      const notes = ok ? [660, 880] : [300, 220];
      notes.forEach((f, i) => {
        const o = actx.createOscillator(), g = actx.createGain();
        o.frequency.value = f; o.connect(g); g.connect(actx.destination);
        const t = actx.currentTime + i * 0.12;
        g.gain.setValueAtTime(0.18, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.18);
        o.start(t); o.stop(t + 0.2);
      });
    } catch (e) { /* なし */ }
  }
  const REC = window.SpeechRecognition || window.webkitSpeechRecognition || null;

  // ---------- ひょうげんの カギ ----------
  // 1つの ステップの 中の おぼえるもの：items（ひょうげん）と talk（やりとり）
  function unitsOf(si) {
    const st = STEPS[si];
    return st.items.map((it, i) => ({ key: `${st.id}:i${i}`, si, kind: 'item', it }))
      .concat((st.talk || []).map((t, i) => ({ key: `${st.id}:t${i}`, si, kind: 'talk', t })));
  }
  function stepProgress(si) {
    const us = unitsOf(si), m = prog().m;
    const got = us.filter((u) => (m[u.key] || 0) >= MASTER).length;
    return { got, total: us.length };
  }

  // ---------- 画面：だれ？ ----------
  function showWho() {
    const ks = kids();
    render(`
      <section class="screen who">
        <a class="hub" href="${HUB}">🎒 アプリを えらぶ</a>
        <h1 class="logo">えいかいわ<b>コース</b></h1>
        <p class="lead">だれが べんきょう する？</p>
        <div class="kids">
          ${ks.map((k) => {
            const p = S.kids[k.id];
            const st = p ? STEPS[Math.min(p.si, STEPS.length - 1)] : null;
            return `<button class="kid" data-id="${esc(k.id)}"><span class="av">${esc(k.icon)}</span><b>${esc(k.name)}</b>
              <small>${st ? `ステップ ${Math.min(p.si, STEPS.length - 1) + 1} / ${STEPS.length}` : 'はじめて'}</small></button>`;
          }).join('')}
        </div>
        ${KP ? `<form class="addkid"><input name="n" maxlength="20" placeholder="なまえを いれて ついか" required><button>ついか</button></form>` : ''}
      </section>`);
    $$('.kid').forEach((b) => b.onclick = () => choose(ks.find((k) => k.id === b.dataset.id)));
    const f = $('.addkid');
    if (f) f.onsubmit = (e) => { e.preventDefault(); const n = f.n.value.trim(); if (n) choose(KP.addKid(n)); };
  }

  // ---------- 画面：はじめての がくねん ----------
  function showGrade() {
    render(`
      <section class="screen grade">
        <h1>${esc(me.icon)} ${esc(me.name)}さん、ようこそ！</h1>
        <p class="lead">いまの がくねんは？<br><small>ちょうど いい ステップから はじめます。まえの ステップも いつでも れんしゅう できるよ。</small></p>
        <div class="grades">${GRADES.map((g, i) => `<button class="gbtn" data-g="${i}">${g}</button>`).join('')}</div>
      </section>`);
    $$('.gbtn').forEach((b) => b.onclick = () => {
      const g = +b.dataset.g;
      S.kids[me.id] = { grade: g, si: START[g] || 0, m: {}, cleared: {}, xp: 0, days: {}, start: START[g] || 0 };
      save(); showMap();
    });
  }

  // ---------- 画面：ロード（ステップの いちらん） ----------
  function header() {
    const bal = KP ? KP.balance(me.id) : null;
    return `<header class="top">
      <button class="me">${esc(me.icon)} <b>${esc(me.name)}</b><small>きりかえ</small></button>
      <span class="pts">${bal != null ? `⭐ ${bal} <small>🎮 ${Math.floor(Math.max(0, bal) / 10)}ぷん</small>` : ''}</span>
      <a class="hub icon" href="${HUB}" aria-label="アプリを えらぶ がめんへ">🎒</a>
    </header>`;
  }
  function bindHeader() {
    const b = $('.top .me');
    if (b) b.onclick = () => { try { sessionStorage.removeItem('kids-hub:picked'); } catch (e) { /* なし */ } me = null; route(); };
  }
  // ぜんぶ おぼえた ステップは クリアに して、つぎへ すすめる
  function syncCleared() {
    const p = prog();
    while (p.si < STEPS.length) {
      const pr = stepProgress(p.si);
      if (pr.got < pr.total) break;
      p.cleared[STEPS[p.si].id] = p.cleared[STEPS[p.si].id] || today();
      p.si++;
    }
    save();
  }
  function showMap() {
    syncCleared();
    const p = prog();
    const done = Object.keys(p.cleared).length;
    let html = header() + `<section class="screen map">
      <div class="goal card">
        <div class="goal-ic">${STEPS[Math.min(p.si, STEPS.length - 1)].icon}</div>
        <div>
          <small>いまの ステップ ${Math.min(p.si, STEPS.length - 1) + 1} / ${STEPS.length}</small>
          <h2>${esc(STEPS[Math.min(p.si, STEPS.length - 1)].title)}</h2>
          <div class="bar"><i style="width:${Math.round(Math.min(p.si, STEPS.length) / STEPS.length * 100)}%"></i></div>
          <small>高3まで ${Math.round(Math.min(p.si, STEPS.length) / STEPS.length * 100)}% ・ クリア ${done}</small>
        </div>
        <button class="btn primary go-now">▶ つづける</button>
      </div>`;
    if (VERBS.length) {
      const vl = VERBS.filter((v) => (p.m['v:' + v.en] || 0) >= MASTER).length;
      html += `<button class="card verbcard go-verbs"><span class="vc-ic">🏃</span><span><b>どうし ${VERBS.length}</b><small>えいごの うごきの ことばを 10こずつ おぼえよう</small>
        <span class="bar"><i style="width:${Math.round(vl / VERBS.length * 100)}%"></i></span><small>おぼえた ${vl} / ${VERBS.length}</small></span><span class="vc-go">▶</span></button>`;
    }
    BANDS.forEach((b, bi) => {
      const idx = STEPS.map((s, i) => i).filter((i) => bandOf(STEPS[i]) === bi);
      if (!idx.length) return;
      html += `<h3 class="band" style="--c:${b.color}">${b.name}<small>${b.sub}</small></h3><div class="steps">`;
      idx.forEach((i) => {
        const st = STEPS[i], pr = stepProgress(i);
        const cleared = !!p.cleared[st.id], locked = i > p.si, curr = i === p.si;
        html += `<button class="step ${cleared ? 'done' : ''} ${locked ? 'locked' : ''} ${curr ? 'curr' : ''}" data-si="${i}" style="--c:${b.color}">
          <span class="no">${i + 1}</span><span class="ic">${locked ? '🔒' : st.icon}</span>
          <span class="tt"><b>${esc(st.title)}</b><small>${p.cleared[st.id] === 'skip' ? '⏩ とびきゅう' : cleared ? '✅ クリア' : locked ? '🔒 タップで とびきゅう テスト' : `おぼえた ${pr.got} / ${pr.total}`}</small></span>
        </button>`;
      });
      html += '</div>';
    });
    html += `<p class="note">せいかいした もんだいは もう 出ないよ。ぜんぶ せいかいすると クリア、つぎの ステップが ひらくよ。<br>まちがえた もんだいは せいかいするまで また 出るよ。せいかい 1もん = ⭐3ポイント（⭐10ポイントで 🎮 ゲーム 1ぷん）</p></section>`;
    render(html);
    bindHeader();
    $('.go-now').onclick = () => showStep(Math.min(p.si, STEPS.length - 1));
    if ($('.go-verbs')) $('.go-verbs').onclick = showVerbs;
    $$('.step').forEach((b) => b.onclick = () => { if (b.classList.contains('locked')) { askSkip('step', +b.dataset.si); return; } showStep(+b.dataset.si); });
    const c = $('.step.curr'); if (c) c.scrollIntoView({ block: 'center' });
  }

  // ---------- 画面：ステップ ----------
  function showStep(si) {
    const st = STEPS[si], pr = stepProgress(si), m = prog().m;
    render(header() + `<section class="screen stepscr">
      <button class="back">← ロードに もどる</button>
      <div class="stephead card">
        <span class="big-ic">${st.icon}</span>
        <div><small>ステップ ${si + 1}</small><h2>${esc(st.title)}</h2><p class="cando">${esc(st.cando)}</p>
          <div class="bar"><i style="width:${Math.round(pr.got / pr.total * 100)}%"></i></div><small>おぼえた ${pr.got} / ${pr.total}</small></div>
      </div>
      <button class="btn primary big go-lesson">▶ レッスン スタート（${QN}もん）</button>
      <button class="btn big ghost go-talk">💬 かいわ れんしゅう</button>
      <h3>🔊 きいて まねしよう</h3>
      <ul class="phrases">
        ${st.items.map((it, i) => `<li><button class="sp" data-en="${esc(it.en)}" aria-label="きく">🔊</button><span class="e">${it.e || ''}</span>
          <span class="t"><b>${esc(it.en)}</b><small>${esc(it.ja)}</small></span><span class="mk">${(m[`${st.id}:i${i}`] || 0) >= MASTER ? '⭐' : ''}</span></li>`).join('')}
      </ul>
      <h3>💬 やりとり</h3>
      <ul class="phrases talk">
        ${(st.talk || []).map((t, i) => `<li><button class="sp" data-en="${esc(t.q + ' ' + t.a)}" aria-label="きく">🔊</button><span class="e">${t.e || ''}</span>
          <span class="t"><b>Q: ${esc(t.q)}</b><small>${esc(t.qja)}</small><b>A: ${esc(t.a)}</b><small>${esc(t.aja)}</small></span><span class="mk">${(m[`${st.id}:t${i}`] || 0) >= MASTER ? '⭐' : ''}</span></li>`).join('')}
      </ul>
    </section>`);
    bindHeader();
    $('.back').onclick = showMap;
    $('.go-lesson').onclick = () => startLesson(si);
    $('.go-talk').onclick = () => showTalk(si, 0);
    $$('.sp').forEach((b) => b.onclick = () => say(b.dataset.en));
  }

  // ---------- もんだい づくり ----------
  // まわりの ステップの ひょうげん（まちがいの せんたくし用）
  function pool(si, kind) {
    const out = [];
    for (let d = 0; d <= 3 && out.length < 12; d++) {
      [si - d, si + d].forEach((j) => {
        if (j < 0 || j >= STEPS.length || (d === 0 && j !== si) || (d > 0 && out.includes(j))) return;
        out.push(j);
      });
    }
    const uniq = [...new Set(out)];
    return uniq.flatMap((j) => kind === 'talk' ? (STEPS[j].talk || []) : STEPS[j].items);
  }
  function choicesFrom(right, cands, n = 4) {
    const seen = new Set([right]);
    const out = [right];
    shuffle(cands).forEach((c) => { if (out.length < n && !seen.has(c)) { seen.add(c); out.push(c); } });
    return shuffle(out);
  }
  const words = (en) => en.replace(/[.!?]+$/, '').split(/\s+/);
  function makeQ(u) {
    const kinds = [];
    if (u.kind === 'item') {
      kinds.push('listen', 'toEn');
      if (u.it.b) kinds.push('blank');
      if (words(u.it.en).length >= 3 && words(u.it.en).length <= 11) kinds.push('order');
      if (REC) kinds.push('speak');
    } else {
      kinds.push('reply', 'reply');
      if (words(u.t.a).length >= 3 && words(u.t.a).length <= 11) kinds.push('orderA');
      if (REC) kinds.push('speakA');
    }
    const k = pick(kinds);
    const it = u.it, t = u.t;
    if (k === 'listen') return { u, k, en: it.en, prompt: 'きこえた えいごは どんな いみ？', audio: it.en, right: it.ja, opts: choicesFrom(it.ja, pool(u.si).map((x) => x.ja)) };
    if (k === 'toEn') return { u, k, prompt: `「${it.ja}」は えいごで？`, pic: it.e, right: it.en, opts: choicesFrom(it.en, pool(u.si).map((x) => x.en)), en: it.en };
    if (k === 'blank') {
      const re = new RegExp(`\\b${it.b.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`);
      const others = pool(u.si).map((x) => x.b).filter(Boolean);
      return { u, k, prompt: `あてはまる ことばは？<small>${esc(it.ja)}</small>`, sentence: it.en.replace(re, '＿＿＿'), right: it.b, opts: choicesFrom(it.b, others), en: it.en };
    }
    if (k === 'order') return { u, k, prompt: `ならべて 「${it.ja}」`, tiles: shuffle(words(it.en)), right: words(it.en).join(' '), en: it.en };
    if (k === 'speak') return { u, k, prompt: `えいごで いってみよう<small>${esc(it.ja)}</small>`, right: it.en, en: it.en, pic: it.e };
    if (k === 'reply') return { u, k, prompt: 'なんて こたえる？', q: t.q, qja: t.qja, audio: t.q, right: t.a, opts: choicesFrom(t.a, pool(u.si, 'talk').map((x) => x.a)), en: t.a };
    if (k === 'orderA') return { u, k, prompt: `こたえを ならべよう<small>${esc(t.aja)}</small>`, q: t.q, audio: t.q, tiles: shuffle(words(t.a)), right: words(t.a).join(' '), en: t.a };
    return { u, k: 'speak', prompt: `こたえを えいごで いってみよう<small>${esc(t.aja)}</small>`, q: t.q, audio: t.q, right: t.a, en: t.a };
  }
  function buildLesson(si) {
    const p = prog();
    p.miss = p.miss || {}; p.seen = p.seen || {};
    const now = Date.now();
    const fresh = (u) => !(p.seen[u.key] > now - RECENT);
    const us = unitsOf(si);
    // 1) この ステップの まだ せいかいしていない もの（1回ずつ）
    const todo = shuffle(us.filter((u) => (p.m[u.key] || 0) < MASTER));
    // 2) まちがいノート（ほかの ステップで まちがえた もの）を さいだい 3もん
    const all = new Map();
    for (let j = 0; j < STEPS.length; j++) unitsOf(j).forEach((u) => all.set(u.key, u));
    const missU = shuffle(Object.keys(p.miss).map((k) => all.get(k)).filter((u) => u && u.si !== si && fresh(u)));
    let list = todo.slice(0, QN);
    list = list.concat(missU.slice(0, Math.min(3, QN - list.length)));
    // 3) この ステップを もう ぜんぶ おぼえていて、やる ものが ないとき（クリアした ステップの おさらい）は、
    //    いちばん むかしに やった ものから じゅんに（10ぷん いないに やった ものは 出さない）
    if (!list.length) {
      list = us.filter(fresh).sort((a, b) => (p.seen[a.key] || 0) - (p.seen[b.key] || 0)).slice(0, QN);
      if (!list.length) list = us.slice().sort((a, b) => (p.seen[a.key] || 0) - (p.seen[b.key] || 0)).slice(0, Math.min(QN, us.length));
    }
    return shuffle(list).map(makeQ);
  }

  // ---------- 画面：レッスン ----------
  function startLesson(si) {
    const qs = buildLesson(si);
    const L = { si, qs, i: 0, good: 0, skip: 0, retry: new Set() };
    nextQ(L);
  }
  // きいている とちゅうで がめんが かわったら マイクを とめる
  let curRec = null;
  function stopRec() { if (curRec) { try { curRec.abort(); } catch (e) { /* なし */ } curRec = null; } }
  function nextQ(L) {
    stopRec();
    if (L.i >= L.qs.length) return endLesson(L);
    const q = L.qs[L.i];
    let body = '';
    if (q.q) body += `<div class="bubble"><button class="sp big" aria-label="きく">🔊</button><span><b>${esc(q.q)}</b>${q.qja ? `<small>${esc(q.qja)}</small>` : ''}</span></div>`;
    if (q.k === 'listen') body += `<button class="listen sp" aria-label="もういちど きく">🔊<small>タップで もういちど</small></button>`;
    if (q.pic && q.k !== 'speak') body += `<div class="pic">${q.pic}</div>`;
    if (q.sentence) body += `<p class="sentence">${esc(q.sentence)}</p>`;
    if (q.opts) body += `<div class="opts">${q.opts.map((o) => `<button class="opt" data-v="${esc(o)}">${esc(o)}</button>`).join('')}</div>`;
    if (q.tiles) body += `<div class="answer" aria-label="こたえ"></div><div class="tiles">${q.tiles.map((w, i) => `<button class="tile" data-i="${i}">${esc(w)}</button>`).join('')}</div><button class="btn primary check" disabled>こたえあわせ</button>`;
    if (q.k === 'speak') body += `${q.pic ? `<div class="pic">${q.pic}</div>` : ''}<button class="mic">🎤<small>おして はなす</small></button><p class="heard"></p>
      <div class="row"><button class="link hint">こたえを きく</button><button class="link skip">いまは はなせない</button></div>`;
    render(`<section class="screen lesson">
      <div class="lbar"><button class="quit" aria-label="やめる">✕</button><div class="bar"><i style="width:${L.i / L.qs.length * 100}%"></i></div><span>${L.i + 1}/${L.qs.length}</span></div>
      <h2 class="prompt">${q.prompt}</h2>
      ${body}
      <div class="fb"></div>
    </section>`);
    $('.quit').onclick = () => { stopRec(); if (L.test) (L.test.kind === 'verb' ? showVerbs : showMap)(); else if (L.verb != null) showVerbSet(L.verb); else showStep(L.si); };
    if (q.audio) { setTimeout(() => say(q.audio), 250); $$('.sp').forEach((b) => b.onclick = () => say(q.audio)); }
    let answered = false;
    const finish = (ok, shown) => {
      if (answered) return; answered = true;
      tone(ok);
      const P = prog(), m = P.m;
      P.miss = P.miss || {}; P.seen = P.seen || {};
      if (L.test) {
        // とびきゅう テスト：おぼえた・まちがいノートは かえない。もういちども なし
        if (ok) { L.good++; P.xp += 10; if (KPA) KPA.correct(); }
      } else if (ok) {
        P.seen[q.u.key] = Date.now();
        L.good++; P.xp += 10; if (KPA) KPA.correct();
        m[q.u.key] = Math.max(m[q.u.key] || 0, MASTER); // せいかいしたら おぼえた → もう 出さない
        delete P.miss[q.u.key];                          // まちがいノートからも けす
      } else {
        P.seen[q.u.key] = Date.now();
        P.miss[q.u.key] = (P.miss[q.u.key] || 0) + 1;    // まちがいノートに いれる（つぎの レッスンでも 出る）
        if (!L.retry.has(q.u.key)) { L.retry.add(q.u.key); L.qs.push(q.u.kind === 'verb' ? makeVQ(q.u) : makeQ(q.u)); } // この レッスンの さいごに もういちど
      }
      save();
      const fb = $('.fb');
      fb.className = 'fb show ' + (ok ? 'ok' : 'ng');
      fb.innerHTML = `<div><b>${ok ? pick(['せいかい！', 'すごい！', 'Great!', 'Nice!']) : 'おしい！'}</b>
        <p class="ans"><button class="sp2" aria-label="きく">🔊</button> ${esc(shown || q.en)}</p></div><button class="btn primary next">つぎへ ▶</button>`;
      say(q.en);
      $('.sp2').onclick = () => say(q.en);
      $('.next').onclick = () => { L.i++; nextQ(L); };
    };
    if (q.opts) $$('.opt').forEach((b) => b.onclick = () => {
      const ok = b.dataset.v === q.right;
      b.classList.add(ok ? 'right' : 'wrong');
      if (!ok) $$('.opt').forEach((x) => { if (x.dataset.v === q.right) x.classList.add('right'); });
      $$('.opt').forEach((x) => x.disabled = true);
      finish(ok, q.k === 'listen' ? `${q.en}（${q.right}）` : q.en);
    });
    if (q.tiles) {
      const ans = $('.answer'), chk = $('.check');
      const placed = [];
      const draw = () => { ans.innerHTML = placed.map((i, n) => `<button class="tile in" data-n="${n}">${esc(q.tiles[i])}</button>`).join(''); chk.disabled = placed.length !== q.tiles.length;
        $$('.tile.in').forEach((b) => b.onclick = () => { const i = placed.splice(+b.dataset.n, 1)[0]; $(`.tiles .tile[data-i="${i}"]`).classList.remove('used'); draw(); }); };
      $$('.tiles .tile').forEach((b) => b.onclick = () => { if (b.classList.contains('used')) return; b.classList.add('used'); placed.push(+b.dataset.i); draw(); });
      chk.onclick = () => { const got = placed.map((i) => q.tiles[i]).join(' '); chk.disabled = true; $$('.tile').forEach((x) => x.disabled = true); finish(got.toLowerCase() === q.right.toLowerCase(), q.en); };
    }
    if (q.k === 'speak') {
      $('.hint').onclick = () => say(q.right, true);
      $('.skip').onclick = () => { answered = true; L.skip++; L.i++; nextQ(L); }; // マイクが つかえない ときは とばす（まちがいに しない）
      // こえの はんてい：3回まで やりなおせる。きこえなかった（しずか・エラー）は かぞえない
      let tries = 0, rec = null;
      const key = q.u.kind === 'item' ? q.u.it.b : q.u.kind === 'verb' ? q.u.v.en : null;
      const heard = (html) => { const h = $('.heard'); if (h) h.innerHTML = html; };
      $('.mic').onclick = () => {
        if (!REC || answered) return;
        if (rec) { try { rec.stop(); } catch (e) { /* なし */ } return; } // きいている ときに もう一度 おすと おわり
        if (window.speechSynthesis) speechSynthesis.cancel();          // おてほんの こえを マイクが ひろわないように
        const r = rec = curRec = new REC();
        r.lang = 'en-US'; r.interimResults = false; r.continuous = false; r.maxAlternatives = 5;
        let got = false;
        $('.mic').classList.add('on'); heard('きいているよ… はなしてね');
        r.onresult = (e) => {
          got = true;
          const alts = [];
          for (const res of e.results) for (const a of res) alts.push(a.transcript);
          const all = [...e.results].map((res) => res[0].transcript).join(' ');
          if (all && !alts.includes(all)) alts.push(all);
          const best = alts.find((a) => window.EikMatch.ok(a, q.right, key));
          if (best) { heard(`「${esc(best)}」`); finish(true, q.en); return; }
          tries++;
          const c = window.EikMatch.check(alts[0] || '', q.right);
          if (tries >= 3) { heard(`「${esc(alts[0] || '')}」`); finish(false, q.en); return; }
          heard(`「${esc(alts[0] || '')}」ときこえたよ。${c.missed.length ? `<b>${esc(c.missed.slice(0, 3).join(', '))}</b> を はっきり いってみよう。` : ''}<br>もういちど おしてね（あと ${3 - tries}回）`);
        };
        r.onerror = (e) => {
          const er = e && e.error;
          if (er === 'not-allowed' || er === 'service-not-allowed') heard('マイクが つかえないよ。せっていで マイクを ゆるすか、「いまは はなせない」を おしてね');
          else if (er === 'no-speech') heard('こえが きこえなかったよ。マイクに ちかづいて もういちど おしてね');
          else if (er !== 'aborted') heard('うまく きこえなかったよ。もういちど おしてね');
        };
        r.onend = () => {
          rec = null;
          const m = $('.mic'); if (m) m.classList.remove('on');
          if (!got && !answered && $('.heard') && /きいているよ/.test($('.heard').textContent)) heard('こえが きこえなかったよ。もういちど おしてね');
        };
        try { r.start(); } catch (e) { rec = null; $('.mic').classList.remove('on'); heard('マイクを はじめられなかったよ。もういちど おしてね'); }
      };
    }
  }
  function endLesson(L) {
    if (L.test) return endSkipTest(L);
    if (L.verb != null) return endVerbLesson(L);
    const p = prog(), si = L.si, st = STEPS[si];
    const pr = stepProgress(si);
    p.days[today()] = (p.days[today()] || 0) + 1;
    let msg = '';
    if (pr.got >= pr.total && !p.cleared[st.id]) {
      p.cleared[st.id] = today();
      if (si === p.si && p.si < STEPS.length) p.si = si + 1;
      msg = si + 1 < STEPS.length
        ? `<div class="clear">🎉 ステップ${si + 1}「${esc(st.title)}」クリア！<br><small>つぎは ステップ${si + 2}「${esc(STEPS[si + 1].title)}」</small></div>`
        : '<div class="clear">🏆 高3まで ぜんぶ クリア！ えいごで しっかり かいわが できるね！</div>';
    }
    save();
    if (KPA) KPA.flush();
    const total = L.qs.length - L.skip;
    render(`<section class="screen result">
      <div class="big-ic">${L.good >= total * 0.8 ? '🌟' : '👍'}</div>
      <h2>レッスン おわり！</h2>
      <p class="score">${L.good} / ${total} せいかい</p>
      ${msg}
      <p>ステップ${si + 1} おぼえた ${pr.got} / ${pr.total}</p>
      <button class="btn primary big again">${msg && si + 1 < STEPS.length ? '▶ つぎの ステップへ' : '▶ もう1かい'}</button>
      <button class="btn big ghost tomap">ロードに もどる</button>
    </section>`);
    // クリアしたら つぎの ステップへ。まだなら 同じ ステップを もう1かい
    $('.again').onclick = () => startLesson(msg && si + 1 < STEPS.length ? si + 1 : si);
    $('.tomap').onclick = showMap;
  }

  // ---------- どうし 300 ----------
  const VERBS = window.VERBS || [];
  const VSETS = window.VERB_SETS || [];
  const vkey = (v) => 'v:' + v.en;
  function vb() {
    const p = prog();
    if (!p.vb) {
      // がくねんで さいしょに ひらく セット（中1→11、中2→16、中3→21。まえの セットも いつでも れんしゅうできる）
      const g = p.grade || 0;
      p.vb = { open: g >= 11 ? 20 : g >= 10 ? 15 : g >= 9 ? 10 : 0, cleared: {} };
      save();
    }
    return p.vb;
  }
  const showPast = (si) => si >= 10 || (prog().grade || 0) >= 8; // 小6から・中学の セットでは かこけいも
  function vsetProgress(si) { const m = prog().m; const got = VSETS[si].filter((v) => (m[vkey(v)] || 0) >= MASTER).length; return { got, total: VSETS[si].length }; }
  const VBANDS = [{ from: 0, name: 'しょうがくせい', sub: 'まいにちの うごき', color: '#38a169' }, { from: 10, name: '中学1・2年', sub: 'きほんの 動詞と ふきそく動詞', color: '#3182ce' }, { from: 20, name: '中学3年〜', sub: 'せつめい・いけんに つかう 動詞', color: '#d53f8c' }];
  function showVerbs() {
    const p = prog(), o = vb();
    const vl = VERBS.filter((v) => (p.m[vkey(v)] || 0) >= MASTER).length;
    let html = header() + `<section class="screen verbs">
      <button class="back">← ロードに もどる</button>
      <div class="card goal"><div class="goal-ic">🏃</div><div><small>どうし ${VERBS.length}</small><h2>おぼえた ${vl} / ${VERBS.length}</h2>
        <div class="bar"><i style="width:${Math.round(vl / VERBS.length * 100)}%"></i></div></div></div>`;
    VBANDS.forEach((b, bi) => {
      const to = VBANDS[bi + 1] ? VBANDS[bi + 1].from : VSETS.length;
      html += `<h3 class="band" style="--c:${b.color}">${b.name}<small>${b.sub}</small></h3><div class="steps">`;
      for (let i = b.from; i < to; i++) {
        const pr = vsetProgress(i), locked = i > o.open, done = pr.got >= pr.total;
        html += `<button class="step ${done ? 'done' : ''} ${locked ? 'locked' : ''} ${i === o.open && !done ? 'curr' : ''}" data-vs="${i}" style="--c:${b.color}">
          <span class="no">${i + 1}</span><span class="ic">${locked ? '🔒' : VSETS[i][0].e}</span>
          <span class="tt"><b>${esc(VSETS[i].slice(0, 4).map((v) => v.en).join(' · '))} …</b><small>${done ? '✅ クリア' : o.cleared[i] === 'skip' ? '⏩ とびきゅう' : locked ? '🔒 タップで とびきゅう テスト' : `おぼえた ${pr.got} / ${pr.total}`}</small></span></button>`;
      }
      html += '</div>';
    });
    html += `<p class="note">1かい せいかいした どうしは もう 出ないよ。10こ ぜんぶ おぼえると つぎの セットが ひらくよ。</p></section>`;
    render(html);
    bindHeader();
    $('.back').onclick = showMap;
    $$('.step[data-vs]').forEach((b) => b.onclick = () => { if (b.classList.contains('locked')) { askSkip('verb', +b.dataset.vs); return; } showVerbSet(+b.dataset.vs); });
    const c = $('.step.curr[data-vs]'); if (c) c.scrollIntoView({ block: 'center' });
  }
  function showVerbSet(si) {
    const m = prog().m, pr = vsetProgress(si), past = showPast(si);
    render(header() + `<section class="screen stepscr">
      <button class="back">← どうし いちらんに もどる</button>
      <div class="stephead card"><span class="big-ic">${VSETS[si][0].e}</span>
        <div><small>どうし セット ${si + 1} / ${VSETS.length}</small><h2>${esc(VSETS[si].map((v) => v.en).join(', '))}</h2>
        <div class="bar"><i style="width:${Math.round(pr.got / pr.total * 100)}%"></i></div><small>おぼえた ${pr.got} / ${pr.total}</small></div></div>
      <button class="btn primary big go-vlesson">▶ レッスン スタート</button>
      <h3>🔊 きいて まねしよう</h3>
      <ul class="phrases verbs-list">
        ${VSETS[si].map((v) => `<li><button class="sp" data-en="${esc(v.en + '. ' + v.ex)}" aria-label="きく">🔊</button><span class="e">${v.e}</span>
          <span class="t"><b>${esc(v.en)}${past ? `<span class="past"> → ${esc(v.past)}</span>` : ''}</b><small>${esc(v.ja)}</small>
          <small class="ex">${esc(v.ex)}<br>${esc(v.exja)}</small></span><span class="mk">${(m[vkey(v)] || 0) >= MASTER ? '⭐' : ''}</span></li>`).join('')}
      </ul>
    </section>`);
    bindHeader();
    $('.back').onclick = showVerbs;
    $('.go-vlesson').onclick = () => startVerbLesson(si);
    $$('.sp').forEach((b) => b.onclick = () => say(b.dataset.en));
  }
  // れいぶんの 中の その どうしの 形（もとの形・かこけい なら 穴うめに できる）
  function verbForm(v) {
    const toks = v.ex.replace(/[.!?,]/g, ' ').split(/\s+/);
    if (toks.some((t) => t.toLowerCase() === v.en)) return { word: v.en, kind: 'base' };
    if (v.past !== v.en && toks.some((t) => t.toLowerCase() === v.past)) return { word: v.past, kind: 'past' };
    return null;
  }
  function makeVQ(u) {
    const v = u.v, others = shuffle(VERBS.filter((x) => x !== v));
    const kinds = ['vMean', 'vToEn', 'vToEn'];
    if (verbForm(v)) kinds.push('vBlank', 'vBlank');
    if (showPast(u.si) && v.past !== v.en) kinds.push('vPast', 'vPast');
    if (REC) kinds.push('vSpeak');
    const k = pick(kinds);
    if (k === 'vMean') return { u, k: 'listen', prompt: 'きこえた どうしは どんな いみ？', audio: v.en, en: v.en, right: v.ja, opts: choicesFrom(v.ja, others.map((x) => x.ja)) };
    if (k === 'vToEn') return { u, k: 'toEn', prompt: `「${v.ja}」は えいごで？`, pic: v.e, en: v.en, right: v.en, opts: choicesFrom(v.en, others.map((x) => x.en)) };
    if (k === 'vPast') {
      // まちがいやすい 形も まぜる（eated, goed など）と ほかの どうしの かこけい
      const wrong = [v.en + (/e$/.test(v.en) ? 'd' : 'ed'), v.en, ...others.slice(0, 6).map((x) => x.past)].filter((w) => w !== v.past);
      return { u, k: 'toEn', prompt: `「${v.en}（${v.ja}）」の かこけい（〜した）は？`, pic: v.e, en: `${v.en} → ${v.past}`, right: v.past, opts: choicesFrom(v.past, wrong) };
    }
    if (k === 'vBlank') {
      const f = verbForm(v);
      const re = new RegExp(`\\b${f.word}\\b`, 'i');
      const pool2 = others.map((x) => (f.kind === 'past' ? x.past : x.en));
      return { u, k: 'blank', prompt: `あてはまる どうしは？<small>${esc(v.exja)}</small>`, sentence: v.ex.replace(re, '＿＿＿'), en: v.ex, right: f.word, opts: choicesFrom(f.word, pool2) };
    }
    return { u, k: 'speak', prompt: `「${v.ja}」を えいごで いってみよう`, pic: v.e, en: v.en, right: v.en };
  }
  function startVerbLesson(si) {
    const p = prog(); p.miss = p.miss || {}; p.seen = p.seen || {};
    const now = Date.now(), fresh = (u) => !(p.seen[u.key] > now - RECENT);
    const us = VSETS[si].map((v) => ({ key: vkey(v), si, kind: 'verb', v }));
    const todo = shuffle(us.filter((u) => (p.m[u.key] || 0) < MASTER));
    // ほかの セットで まちがえた どうし（さいだい 3こ）
    const byKey = new Map(); VSETS.forEach((set, j) => set.forEach((v) => byKey.set(vkey(v), { key: vkey(v), si: j, kind: 'verb', v })));
    const missU = shuffle(Object.keys(p.miss).filter((k) => k.startsWith('v:')).map((k) => byKey.get(k)).filter((u) => u && u.si !== si && fresh(u)));
    let list = todo.concat(missU.slice(0, 3));
    if (!list.length) list = us.filter(fresh).sort((a, b) => (p.seen[a.key] || 0) - (p.seen[b.key] || 0)).slice(0, QN);
    if (!list.length) list = us.slice();
    nextQ({ si, verb: si, qs: shuffle(list).map(makeVQ), i: 0, good: 0, skip: 0, retry: new Set() });
  }
  function endVerbLesson(L) {
    const p = prog(), si = L.verb, o = vb(), pr = vsetProgress(si);
    p.days[today()] = (p.days[today()] || 0) + 1;
    let msg = '';
    if (pr.got >= pr.total && !o.cleared[si]) {
      o.cleared[si] = today();
      if (o.open <= si && si + 1 < VSETS.length) o.open = si + 1;
      msg = si + 1 < VSETS.length ? `<div class="clear">🎉 どうし セット${si + 1} クリア！<br><small>セット${si + 2} が ひらいたよ</small></div>` : `<div class="clear">🏆 どうし ${VERBS.length}こ ぜんぶ おぼえた！</div>`;
    }
    save();
    if (KPA) KPA.flush();
    const total = L.qs.length - L.skip, next = msg && si + 1 < VSETS.length;
    render(`<section class="screen result">
      <div class="big-ic">${L.good >= total * 0.8 ? '🌟' : '👍'}</div>
      <h2>レッスン おわり！</h2>
      <p class="score">${L.good} / ${total} せいかい</p>
      ${msg}
      <p>セット${si + 1} おぼえた ${pr.got} / ${pr.total}</p>
      <button class="btn primary big again">${next ? '▶ つぎの セットへ' : '▶ もう1かい'}</button>
      <button class="btn big ghost tomap">どうし いちらんに もどる</button>
    </section>`);
    $('.again').onclick = () => startVerbLesson(next ? si + 1 : si);
    $('.tomap').onclick = showVerbs;
  }

  // ---------- とびきゅう テスト ----------
  // ひらいていない ステップ（どうしの セット）を タップすると、そこまでの ぶんから テスト。8わり せいかいで そこまで すすめる
  const TEST_PASS = 0.8;
  const testSize = (n) => Math.max(10, Math.min(20, n));
  function noSpeak(make, u) { let q; for (let i = 0; i < 8; i++) { q = make(u); if (q.k !== 'speak') return q; } return q; }
  function skipInfo(kind, target) {
    const from = kind === 'step' ? prog().si : vb().open;
    const name = kind === 'step' ? `ステップ${target + 1}「${STEPS[target].title}」` : `どうし セット${target + 1}`;
    return { from, name, qn: testSize(target - from) };
  }
  function askSkip(kind, target) {
    const { from, name, qn } = skipInfo(kind, target);
    if (target <= from) return kind === 'step' ? showStep(target) : showVerbSet(target);
    const unit = kind === 'step' ? 'ステップ' : 'セット';
    render(header() + `<section class="screen skiptest">
      <button class="back">← もどる</button>
      <div class="card skipcard"><div class="big-ic">⏩</div><h2>とびきゅう テスト</h2>
        <p><b>${esc(name)}</b> まで いっきに すすめるよ。</p>
        <p>${unit} ${from + 1}〜${target} から ${qn}もん。<b>${Math.ceil(qn * TEST_PASS)}もん いじょう</b> せいかいで ごうかく！</p>
        <p class="note">とばした ${unit}も あとから いつでも れんしゅう できるよ。<br>テストで まちがえても まちがいノートには はいらないよ。</p></div>
      <button class="btn primary big go-test">▶ テスト スタート</button>
    </section>`);
    bindHeader();
    $('.back').onclick = kind === 'step' ? showMap : showVerbs;
    $('.go-test').onclick = () => startSkipTest(kind, target);
  }
  function startSkipTest(kind, target) {
    const { from, qn } = skipInfo(kind, target);
    const units = [];
    for (let j = from; j < target; j++) {
      if (kind === 'step') units.push(...unitsOf(j));
      else units.push(...VSETS[j].map((v) => ({ key: vkey(v), si: j, kind: 'verb', v })));
    }
    // とばす ステップ（セット）から まんべんなく えらぶ
    const by = new Map();
    shuffle(units).forEach((u) => { if (!by.has(u.si)) by.set(u.si, []); by.get(u.si).push(u); });
    const groups = shuffle([...by.values()]), order = [];
    for (let k = 0; order.length < qn && groups.some((g) => g.length); k++) { const g = groups[k % groups.length]; if (g.length) order.push(g.pop()); }
    const qs = shuffle(order).map((u) => noSpeak(u.kind === 'verb' ? makeVQ : makeQ, u));
    nextQ({ si: from, verb: kind === 'verb' ? from : null, test: { kind, from, target }, qs, i: 0, good: 0, skip: 0, retry: new Set() });
  }
  function endSkipTest(L) {
    const t = L.test, p = prog(), name = skipInfo(t.kind, t.target).name;
    const total = L.qs.length - L.skip, need = Math.ceil(total * TEST_PASS), pass = total > 0 && L.good >= need;
    if (pass) {
      if (t.kind === 'step') {
        for (let j = t.from; j < t.target; j++) p.cleared[STEPS[j].id] = p.cleared[STEPS[j].id] || 'skip';
        p.si = Math.max(p.si, t.target);
      } else {
        const o = vb();
        for (let j = t.from; j < t.target; j++) o.cleared[j] = o.cleared[j] || 'skip';
        o.open = Math.max(o.open, t.target);
      }
    }
    save();
    if (KPA) KPA.flush();
    render(`<section class="screen result">
      <div class="big-ic">${pass ? '🎉' : '💪'}</div>
      <h2>${pass ? 'とびきゅう ごうかく！' : 'おしい！'}</h2>
      <p class="score">${L.good} / ${total} せいかい</p>
      ${pass ? `<div class="clear">⏩ <b>${esc(name)}</b> から はじめられるよ！</div>`
        : `<p>ごうかくまで あと ${need - L.good}もん。とちゅうの ステップで れんしゅうしてから、また チャレンジしてね。</p>`}
      <button class="btn primary big go">${pass ? '▶ はじめる' : '▶ もういちど テスト'}</button>
      <button class="btn big ghost tomap">${t.kind === 'verb' ? 'どうし いちらんに もどる' : 'ロードに もどる'}</button>
    </section>`);
    $('.go').onclick = () => (pass ? (t.kind === 'verb' ? showVerbSet(t.target) : showStep(t.target)) : startSkipTest(t.kind, t.target));
    $('.tomap').onclick = t.kind === 'verb' ? showVerbs : showMap;
  }

  // ---------- 画面：かいわ れんしゅう（ロールプレイ） ----------
  function showTalk(si, ti) {
    const st = STEPS[si], talks = st.talk || [];
    if (!talks.length) return showStep(si);
    const t = talks[ti % talks.length];
    const opts = choicesFrom(t.a, pool(si, 'talk').map((x) => x.a), 3);
    render(header() + `<section class="screen talkscr">
      <button class="back">← ステップに もどる</button>
      <h2>💬 かいわ れんしゅう <small>${ti % talks.length + 1} / ${talks.length}</small></h2>
      <div class="chat">
        <div class="msg them"><span class="who">🧑‍🏫</span><div><b>${esc(t.q)}</b><small>${esc(t.qja)}</small></div><button class="sp" aria-label="きく">🔊</button></div>
        <div class="msg you pending"><div>？</div><span class="who">${esc(me.icon)}</span></div>
      </div>
      <p class="lead">あなたの へんじは？ えらんで こえに だして いってみよう</p>
      <div class="opts">${opts.map((o) => `<button class="opt" data-v="${esc(o)}">${esc(o)}</button>`).join('')}</div>
      <div class="row"><button class="btn ghost nexttalk" hidden>つぎの かいわ ▶</button></div>
    </section>`);
    bindHeader();
    $('.back').onclick = () => showStep(si);
    $('.sp').onclick = () => say(t.q);
    setTimeout(() => say(t.q), 250);
    $$('.opt').forEach((b) => b.onclick = () => {
      const ok = b.dataset.v === t.a;
      tone(ok);
      b.classList.add(ok ? 'right' : 'wrong');
      if (!ok) return;
      $$('.opt').forEach((x) => x.disabled = true);
      const you = $('.msg.you');
      you.classList.remove('pending');
      you.querySelector('div').innerHTML = `<b>${esc(t.a)}</b><small>${esc(t.aja)}</small>`;
      say(t.a);
      $('.nexttalk').hidden = false;
      $('.nexttalk').onclick = () => showTalk(si, ti + 1);
    });
  }

  // ---------- じゅんばん ----------
  function route() {
    if (!me) return showWho();
    if (!S.kids[me.id]) return showGrade();
    showMap();
  }

  // せいかい 1もん = 3ポイント（まなびの いりぐち と 共通）
  const KPA = KP && KP.answers ? KP.answers('eikaiwa', { label: 'えいかいわ せいかい' }) : null;
  if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
  route();
})();
