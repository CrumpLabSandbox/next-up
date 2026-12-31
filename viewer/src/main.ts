import { WorldView } from './runtime/world-view';
import { Feed } from './ui/feed';
import { Stage } from './stage';
import { Hud } from './ui/hud';
import { Story, esc, rollText } from './ui/story';
import { gameFromEvents } from '../../shared/game';
import { snapshot, type Snapshot } from './model';
import { MOVIES } from './movies';
import { TIERS, THREE_TIERS, fmtBytes, fmtTier } from '../../shared/ladder';
import type { RunInfo, TimelineEvent, WorldState } from '../../shared/types';
import type { Cutscene } from '../../shared/cutscene';

const $ = <T extends HTMLElement>(sel: string) => document.querySelector(sel) as T;
const params = new URLSearchParams(location.search);

if (params.has('capture')) {
  // Legacy headless mode for orchestrator/run.ts: render a state passed in from Playwright.
  document.body.classList.add('capture');
  const canvas = document.createElement('canvas');
  $('#stage').prepend(canvas);
  const view = new WorldView(canvas);
  (window as unknown as Record<string, unknown>).__nextup = {
    async render(state: WorldState, which: 'story' | 'overview' = 'story') {
      await view.setState(state, false);
      view.renderStill(which);
      return { errors: view.drainErrors(), triangles: view.triangleCount(), lights: view.lightCount() };
    },
    async renderCutscene(state: WorldState, cs: Cutscene, t: number) {
      await view.setState(state, false);
      await view.renderCutsceneStill(cs, t);
      return { errors: view.drainErrors() };
    },
    async cutsceneSheet(state: WorldState, cs: Cutscene, times: number[]) {
      await view.setState(state, false);
      const image = await view.renderCutsceneSheet(cs, times);
      return { image, errors: view.drainErrors() };
    },
    async measure(state: WorldState) {
      await view.setState(state, false);
      return view.measure();
    },
  };
  (window as unknown as Record<string, unknown>).__nextupReady = true;
} else {
  startViewer();
}

function startViewer() {
  const stage = new Stage($('#stage'));
  const feed = new Feed($('#feed'));
  const pos = $<HTMLInputElement>('#pos');
  const playBtn = $<HTMLButtonElement>('#play');
  const story = new Story($('#story'));
  const line = $('#line');
  const phone = matchMedia('(max-width: 760px), (max-height: 500px)');
  const touch = matchMedia('(pointer: coarse)');
  const thumb = $<HTMLImageElement>('#thumb');
  const hud = new Hud($('#hud'));
  const skipBtn = $<HTMLButtonElement>('#skipcut');
  const cutsBox = $<HTMLInputElement>('#cuts');
  try { cutsBox.checked = localStorage.getItem('nextup.cutscenes') !== 'off'; } catch { /* storage unavailable */ }
  cutsBox.onchange = () => { try { localStorage.setItem('nextup.cutscenes', cutsBox.checked ? 'on' : 'off'); } catch { /* ignore */ } };
  let cutPlaying = false;

  // The strip below the picture shows one thing at a time, most urgent first.
  let hoverHtml = '', captionText = '', captionStyle = '', eventHtml = '';
  let eventTimer: number | undefined;
  // Shown when a scene or film takes a moment to prepare; the old picture keeps moving meanwhile.
  let waitText = '', waitTimer: number | undefined;
  function waitFor(text: string) {
    clearTimeout(waitTimer);
    if (text) waitTimer = window.setTimeout(() => { waitText = text; updateLine(); }, 400);
    else if (waitText) { waitText = ''; updateLine(); }
  }
  function updateLine() {
    if (captionText) { line.className = captionStyle === 'title' ? 'title' : 'caption'; line.textContent = captionText; return; }
    if (waitText) { line.className = ''; line.textContent = waitText; return; }
    line.className = !hoverHtml && eventHtml ? 'event' : '';
    line.innerHTML = hoverHtml || eventHtml || idleLine();
  }
  function idleLine() {
    if (document.querySelector('#modes .on')?.getAttribute('data-mode') === 'walk') return 'WASD or arrows move, Shift runs, drag to look, Esc returns to the story';
    if (run?.status === 'running' && run.awaiting && cursor >= events.length) return `Turn ${run.awaiting.turn} of ${run.maxTurns}: your move`;
    return cursor > 0 && run ? `Turn ${turnAt(cursor)} of ${run.maxTurns}` : '';
  }
  function showEvent(html: string, ms = 5000) {
    eventHtml = html;
    updateLine();
    clearTimeout(eventTimer);
    eventTimer = window.setTimeout(() => { eventHtml = ''; updateLine(); }, ms);
  }
  stage.onCaption = (text, style) => { captionText = text; captionStyle = style; updateLine(); };

  // Turns filmed again later (see orchestrator/recut.ts) play their new film instead of the original.
  let recuts: Record<string, { cutscene: Cutscene }> = {};
  async function loadRecuts(id: string) {
    const r = await fetch(`runs/${id}/recuts.json`, { cache: 'no-store' }).catch(() => null);
    recuts = r?.ok ? await r.json().catch(() => ({})) : {};
  }
  const filmOf = (ev: Extract<TimelineEvent, { type: 'cutscene' }>) => recuts[ev.turn]?.cutscene ?? ev.cutscene;

  async function playCut(cs: unknown) {
    cutPlaying = true;
    skipBtn.hidden = false;
    waitFor('Getting the film ready…');
    await stage.playCutscene(cs, () => waitFor(''));
    waitFor('');
    skipBtn.hidden = true;
    cutPlaying = false;
    captionText = '';
    updateLine();
  }
  skipBtn.onclick = () => stage.stopCutscene();

  let run: RunInfo | null = null;
  let events: TimelineEvent[] = [];
  let cursor = 0; // number of events revealed
  let snap: Snapshot | null = null;
  let seekToken = 0;
  let playing = false;
  let timer: number | undefined;
  let pollTimer: number | undefined;

  const speed = () => Number($<HTMLSelectElement>('#speed').value) || 1;

  async function loadRuns() {
    const runs: RunInfo[] = await fetch('runs/index.json').then((r) => r.json());
    const sel = $<HTMLSelectElement>('#run');
    sel.innerHTML = runs.map((r) => `<option value="${r.id}">${r.id} · ${r.turnsCompleted}/${r.maxTurns} · ${r.status}</option>`).join('');
    $('#empty').hidden = runs.length > 0;
    const want = params.get('run') ?? (runs.find((r) => r.mode !== 'words') ?? runs[0])?.id; // open on a world with pictures
    if (want) { sel.value = want; await openRun(want); }
    sel.onchange = () => {
      history.replaceState(null, '', `?run=${sel.value}`);
      openRun(sel.value);
    };
  }

  // Timelines only grow, so while following a live run fetch just the new bytes. Servers that
  // ignore Range (Vite, for one) answer 200 with the whole file, which works too.
  let bytes = 0;
  const parseLines = (text: string) => text.split('\n').filter(Boolean).map((l) => JSON.parse(l) as TimelineEvent);
  const getInfo = (id: string): Promise<RunInfo> => fetch(`runs/${id}/run.json`, { cache: 'no-store' }).then((r) => r.json());
  async function getTimeline(id: string): Promise<TimelineEvent[]> {
    const r = await fetch(`runs/${id}/timeline.jsonl`, { cache: 'no-store' });
    const buf = r.ok ? await r.arrayBuffer() : new ArrayBuffer(0);
    bytes = buf.byteLength;
    return parseLines(new TextDecoder().decode(buf));
  }
  async function getMore(id: string, have: TimelineEvent[]): Promise<TimelineEvent[]> {
    if (!bytes) return getTimeline(id);
    const r = await fetch(`runs/${id}/timeline.jsonl`, { cache: 'no-store', headers: { Range: `bytes=${bytes}-` } });
    if (r.status === 416) {
      const size = Number(r.headers.get('Content-Range')?.split('/')[1]);
      return size < bytes ? getTimeline(id) : have; // shorter file: the run was resumed from an earlier turn
    }
    if (!r.ok) return have;
    const buf = await r.arrayBuffer();
    if (r.status === 200) { bytes = buf.byteLength; return parseLines(new TextDecoder().decode(buf)); }
    try {
      const more = parseLines(new TextDecoder().decode(buf));
      bytes += buf.byteLength;
      return [...have, ...more];
    } catch { return getTimeline(id); }
  }

  async function openRun(id: string) {
    pause();
    clearInterval(pollTimer);
    const [info, evs] = await Promise.all([getInfo(id), getTimeline(id), loadRecuts(id)]);
    run = info;
    events = evs.map((e) => (e.type === 'cutscene' && recuts[e.turn] ? { ...e, cutscene: filmOf(e) } : e));
    // Words-only runs have no picture and no playback: the whole story is one page to read.
    const words = info.mode === 'words';
    document.body.classList.toggle('words', words);
    $('#premise').textContent = info.premise || (words ? 'A story told in words only' : '');
    const film = MOVIES[id];
    const movie = $<HTMLAnchorElement>('#movie');
    movie.hidden = !film?.youtube;
    if (film?.youtube) { movie.href = film.youtube; movie.title = `${film.title} (${film.minutes} minutes, on YouTube)`; }
    $('#ladder').hidden = info.mode !== 'ladder' && info.mode !== 'tiered';
    feed.clear();
    hud.reset();
    $('#cutopt').hidden = !info.gameMaster;
    $('[data-tab="game"]').hidden = !info.gameMaster || words;
    setTab('story');
    renderTicks();
    // A live run opens at the present; a finished one opens at its beginning.
    await seek(info.status === 'running' || words ? events.length : 0, false);
    const jump = $<HTMLSelectElement>('#jump');
    jump.hidden = !words;
    if (words) {
      const turns = [...new Set(events.map((e) => e.turn))];
      jump.innerHTML = turns.map((t) => `<option value="${t}">${t === 0 ? 'Opening' : `Turn ${t}`}</option>`).join('');
      $('#story').scrollTop = 0;
    }
    updateStatus();
    if (info.status === 'running') pollTimer = window.setInterval(poll, 2000);
  }

  let polling = false;
  let offline = false;
  async function poll() {
    if (!run || polling) return;
    polling = true;
    const id = run.id;
    try {
      const info = await getInfo(id);
      const evs = await getMore(id, events);
      if (run?.id !== id) return; // another run was opened meanwhile
      offline = false;
      run = info;
      if (evs.length < events.length) { events = evs; renderTicks(); await seek(events.length, false); }
      else if (evs.length > events.length) {
        const atEnd = cursor >= events.length;
        events = evs;
        renderTicks();
        if (atEnd && !playing) play();
      }
      if (info.status !== 'running') clearInterval(pollTimer);
    } catch { offline = true; } finally { polling = false; }
    updateStatus();
  }
  // Phones freeze background tabs; catch up as soon as the page is visible again.
  document.addEventListener('visibilitychange', () => { if (!document.hidden && run?.status === 'running') poll(); });

  /** Who is at work now, judged from the last recorded step. */
  function nextAgent(): string {
    const e = events[events.length - 1];
    if (!e || !run) return 'The Narrator is imagining the world';
    switch (e.type) {
      case 'player': return run.gameMaster ? 'The Game Master is ruling on your move' : 'The Narrator is writing';
      case 'gamemaster': return 'The Narrator is writing';
      case 'narrator': return 'The Builder is building the scene';
      case 'builder': return 'Rendering the scene';
      case 'designer': case 'system': case 'budget': return 'The Builder is polishing the scene';
      case 'render': return e.final === false ? 'The Designer is studying the view' : run.gameMaster ? 'The Cutscene Director is filming' : 'The next turn is starting';
      case 'cutscene': return 'Preparing the next turn';
      default: return 'The agents are working';
    }
  }
  function updateWorking() {
    const w = $('#working');
    const busy = run?.status === 'running' && !run.awaiting;
    w.hidden = !busy && !offline;
    w.classList.toggle('offline', offline);
    if (w.hidden) return;
    if (offline) { w.textContent = 'Can’t reach the world. Retrying…'; return; }
    const last = events[events.length - 1] as { ts?: string } | undefined;
    const s = Math.max(0, Math.round((Date.now() - Date.parse(last?.ts ?? run!.created)) / 1000));
    w.textContent = `${nextAgent()} · ${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  }
  setInterval(updateWorking, 1000);

  function updateStatus() {
    const s = $('#status');
    s.textContent = run ? `${run.turnsCompleted}/${run.maxTurns} turns · ${run.status !== 'running' ? run.status : run.awaiting ? 'your move' : 'working'}` : '';
    s.classList.toggle('live', run?.status === 'running');
    updateSay();
    updateWorking();
    updateLine();
  }

  // Human Wanderer mode: show the input box while the run waits for a move.
  const say = $<HTMLFormElement>('#say');
  const action = $<HTMLTextAreaElement>('#say-action');
  // Keep a half-typed move if the phone reloads the page.
  const draftKey = () => `nextup.draft.${run?.id}.${sayTurn}`;
  const store = (f: () => void) => { try { f(); } catch { /* storage unavailable */ } };
  action.addEventListener('input', () => store(() => localStorage.setItem(draftKey(), action.value)));
  // Size the phone layout to what the on-screen keyboard leaves visible.
  const vv = window.visualViewport;
  const fitPhone = () => {
    const st = document.documentElement.style;
    const typing = phone.matches && touch.matches && say.contains(document.activeElement);
    document.body.classList.toggle('typing', typing);
    if (typing && vv) { st.setProperty('--vh', `${vv.height}px`); st.setProperty('--vtop', `${vv.offsetTop}px`); }
    else { st.removeProperty('--vh'); st.removeProperty('--vtop'); }
  };
  vv?.addEventListener('resize', fitPhone);
  vv?.addEventListener('scroll', fitPhone);
  say.addEventListener('focusin', fitPhone);
  // Wait a moment on blur so a tap on Send lands before the layout moves back.
  say.addEventListener('focusout', () => setTimeout(fitPhone, 150));
  let sayTurn = -1;
  function updateSay() {
    const waiting = run?.status === 'running' && run.awaiting ? run.awaiting.turn : -1;
    if (waiting !== sayTurn) {
      sayTurn = waiting;
      say.hidden = waiting < 0;
      const role = run?.awaiting?.role ?? 'wanderer';
      const roleName = { wanderer: 'Your move', narrator: 'You are the Narrator', designer: 'You are the Graphic Designer', gamemaster: 'You are the Game Master' }[role];
      $('.say-head').textContent = `${roleName}, turn ${waiting}`;
      action.placeholder = run?.awaiting?.prompt ?? 'What do you do, say or ask?';
      $<HTMLInputElement>('#say-thought').hidden = role !== 'wanderer';
      $('#say-status').textContent = '';
      say.querySelector('button')!.disabled = false;
      if (waiting >= 0) {
        action.value = '';
        store(() => (action.value = localStorage.getItem(draftKey()) ?? ''));
        if (!touch.matches) action.focus(); // on a phone this would throw up the keyboard unasked
      }
    }
  }
  say.onsubmit = async (e) => {
    e.preventDefault();
    const text = action.value.trim();
    if (!text || !run || sayTurn < 0) return;
    say.querySelector('button')!.disabled = true;
    $('#say-status').textContent = 'sending…';
    const res = await fetch('api/input', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ run: run.id, turn: sayTurn, role: run.awaiting?.role ?? 'wanderer', action: text, thought: $<HTMLInputElement>('#say-thought').value }),
    }).catch(() => null);
    if (res?.ok) {
      store(() => localStorage.removeItem(draftKey()));
      action.value = '';
      (document.activeElement as HTMLElement | null)?.blur();
      $<HTMLInputElement>('#say-thought').value = '';
      $('#say-status').textContent = 'sent. The world is answering…';
    } else {
      say.querySelector('button')!.disabled = false;
      $('#say-status').textContent = `couldn't send (${res ? (await res.json().catch(() => ({}))).error ?? res.status : 'offline'})`;
    }
  };
  action.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); say.requestSubmit(); }
  });

  function renderTicks() {
    pos.max = String(events.length);
    const ticks = $('#ticks');
    ticks.innerHTML = '';
    events.forEach((e, i) => {
      const left = `${(i / Math.max(1, events.length)) * 100}%`;
      if (e.type === 'engine' || e.type === 'budget') {
        const t = document.createElement('i');
        t.className = e.type;
        t.style.left = left;
        t.title = e.type === 'engine' ? `engine ${e.version}` : `budget ${fmtBytes(e.limit)}`;
        ticks.append(t);
      } else if (i === 0 || events[i - 1].turn !== e.turn) {
        const t = document.createElement('i');
        t.style.left = left;
        ticks.append(t);
      }
    });
  }

  /** Ladder header: which engine is live and how full the budget is (log scale). */
  function updateLadder(s: Snapshot) {
    if (run?.mode !== 'ladder' && run?.mode !== 'tiered') return;
    const eng = $('#engine');
    eng.textContent = run.mode === 'tiered' ? (s.engine ?? '') : `engine ${s.engine ?? '–'}`;
    eng.title = s.engineNotes || (run.mode === 'tiered' ? fmtTier(THREE_TIERS[Math.max(0, s.tier)]) : '');
    const ladder = run.mode === 'tiered' ? THREE_TIERS.map((t) => t.bytes) : TIERS;
    const lo = Math.log(ladder[0] / 4), hi = Math.log(ladder[ladder.length - 1]);
    const frac = (b: number) => `${Math.max(0, Math.min(1, (Math.log(Math.max(1, b)) - lo) / (hi - lo))) * 100}%`;
    $('#budget-limit').style.width = frac(s.limit);
    $('#budget-used').style.width = frac(s.bytes ?? 0);
    $('#budget-label').textContent = `${fmtBytes(s.bytes ?? 0)} / ${fmtBytes(s.limit)}`;
  }

  const turnAt = (c: number) => (c > 0 ? events[c - 1].turn : 0);

  async function seek(c: number, animate: boolean) {
    c = Math.max(0, Math.min(events.length, c));
    if (cutPlaying) stage.stopCutscene();
    // Render events carry no world change; reveal them with the step before.
    while (c < events.length && c > 0 && events[c].type === 'render') c++;
    cursor = c;
    feed.show(events, cursor, run?.id ?? '');
    pos.value = String(cursor);
    $('#turnlabel').textContent = cursor === 0 ? 'start' : `turn ${turnAt(cursor)} / ${run?.maxTurns ?? 0}`;
    story.show(events, cursor);
    $('#last').classList.toggle('behind', cursor < events.length);
    updateLine();
    if (!run || run.mode === 'words') { seekToken++; return; }
    if (run.gameMaster) {
      const count = hud.render(gameFromEvents(events, cursor), animate);
      if (!count) $('#hud').innerHTML = '<p class="s-none">Nothing to track yet. The Game Master adds goals, items and meters as the story earns them.</p>';
      const ev = events[cursor - 1];
      if (animate && ev?.type === 'gamemaster' && ev.ops.length && tab !== 'game') $('[data-tab="game"]').classList.add('news');
    }
    const token = ++seekToken;
    const s = await snapshot(run, events, cursor);
    if (token !== seekToken) return;
    snap = s;
    updateLadder(s);
    waitFor('Setting the scene…');
    await stage.show(s.engineUrl, s.world, animate);
    if (token === seekToken) waitFor('');
  }

  function delayFor(ev: TimelineEvent | undefined) {
    if (!ev) return 1000;
    const base = ev.type === 'player' ? 1800 + ev.action.length * 15
      : ev.type === 'narrator' ? Math.min(7000, 1500 + ev.narration.length * 18)
      : ev.type === 'builder' ? 3000
      : ev.type === 'designer' ? Math.min(8000, 2500 + ev.critique.length * 15)
      : ev.type === 'engineer' ? 4500
      : ev.type === 'gamemaster' ? 3800
      : ev.type === 'cutscene' ? 700
      : ev.type === 'reviewer' ? Math.min(10000, 3000 + ev.assessment.length * 15)
      : ev.type === 'engine' ? 4000
      : ev.type === 'budget' ? 2500
      : 1000;
    return base / speed();
  }

  async function step() {
    if (cursor >= events.length) {
      pause(); // a live run starts playing again when poll() finds new events
      return;
    }
    await seek(cursor + 1, true);
    const ev = events[cursor - 1];
    if (ev?.type === 'gamemaster' && (ev.announce || ev.roll?.visible)) {
      const roll = rollText(ev);
      showEvent(`${esc(ev.announce)}${roll ? ` (${esc(roll)})` : ''}`);
    }
    if (ev?.type === 'cutscene' && cutsBox.checked && playing) await playCut(filmOf(ev));
    if (playing) timer = window.setTimeout(step, delayFor(ev));
  }

  function play() {
    if (playing) return;
    if (cursor >= events.length && run?.status !== 'running') seek(0, false);
    playing = true;
    playBtn.innerHTML = '&#10074;&#10074;';
    timer = window.setTimeout(step, 300);
  }

  function pause() {
    playing = false;
    clearTimeout(timer);
    playBtn.innerHTML = '&#9654;&#xFE0E;';
  }

  const replayCut = async (turn: number) => {
    pause();
    const i = events.findIndex((e) => e.type === 'cutscene' && e.turn === turn);
    if (i < 0) return;
    await seek(i + 1, false);
    const ev = events[i];
    if (ev.type === 'cutscene') await playCut(filmOf(ev));
  };
  feed.onPlayCutscene = replayCut;
  story.onPlayCutscene = replayCut;
  feed.onSeekTurn = (t) => {
    if (run?.mode === 'words') return;
    pause();
    const i = events.findIndex((e) => e.turn > t);
    seek(i < 0 ? events.length : i, false);
  };

  playBtn.onclick = () => (playing ? pause() : play());
  $('#fwd').onclick = () => { pause(); seek(cursor + 1, true); };
  $('#back').onclick = () => {
    pause();
    let c = cursor;
    while (c > 0 && events[c - 1].type === 'render') c--;
    seek(c - 1, false);
  };
  $('#first').onclick = () => { pause(); seek(0, false); };
  $('#last').onclick = () => { pause(); seek(events.length, false); };
  pos.oninput = () => { pause(); seek(Number(pos.value), false); };
  pos.onmousemove = (e) => {
    const r = pos.getBoundingClientRect();
    const c = Math.round(((e.clientX - r.left) / r.width) * events.length);
    const shot = [...events.slice(0, Math.max(1, c))].reverse().find((ev) => ev.type === 'render' && ev.shot);
    if (!shot || shot.type !== 'render' || !run) { thumb.hidden = true; return; }
    thumb.src = `runs/${run.id}/${shot.shot}`;
    thumb.style.left = `${e.clientX - r.left}px`;
    thumb.hidden = false;
  };
  pos.onmouseleave = () => (thumb.hidden = true);

  const modeButtons = () => document.querySelectorAll<HTMLButtonElement>('#modes button');
  function setMode(m: string) {
    if (!stage.modes.includes(m)) m = 'follow';
    stage.setMode(m);
    modeButtons().forEach((b) => b.classList.toggle('on', b.dataset.mode === m));
    updateLine();
  }
  stage.onModes = (modes) => {
    modeButtons().forEach((b) => (b.disabled = !modes.includes(b.dataset.mode!)));
    const on = [...modeButtons()].find((b) => b.classList.contains('on'))?.dataset.mode ?? 'follow';
    if (!modes.includes(on)) setMode('follow');
  };
  modeButtons().forEach((b) => (b.onclick = () => setMode(phone.matches && b.classList.contains('on') ? 'follow' : b.dataset.mode!)));

  // Panel tabs: Story to play, Game for goals and items, Agents for the full log.
  let tab = 'story';
  const tabs = [...document.querySelectorAll<HTMLButtonElement>('#tabs button')];
  function setTab(name: string) {
    tab = name;
    for (const t of tabs) {
      const on = t.dataset.tab === name;
      t.setAttribute('aria-selected', String(on));
      $(`#${t.getAttribute('aria-controls')}`).hidden = !on;
      if (on) t.classList.remove('news');
    }
    if (run?.mode === 'words') { toTurn(Number($<HTMLSelectElement>('#jump').value)); return; }
    if (name === 'story') story.toLatest();
    if (name === 'agents') $('#feed').scrollTop = $('#feed').scrollHeight;
  }
  tabs.forEach((t) => (t.onclick = () => setTab(t.dataset.tab!)));

  // Words-only runs: the turn picker moves the open tab, and follows along as you scroll.
  const jumpSel = $<HTMLSelectElement>('#jump');
  const wordsPane = () => $(tab === 'agents' ? '#feed' : '#story');
  function toTurn(t: number) {
    const pane = wordsPane();
    const at = pane.querySelector<HTMLElement>(`[data-turn="${t}"]`);
    if (at) pane.scrollTop = t === 0 ? 0 : at.offsetTop - pane.offsetTop - 12;
  }
  jumpSel.onchange = () => toTurn(Number(jumpSel.value));
  for (const id of ['#story', '#feed']) $(id).addEventListener('scroll', () => {
    const pane = wordsPane();
    if (run?.mode !== 'words' || pane.id !== id.slice(1)) return;
    let now = '0';
    for (const s of pane.querySelectorAll<HTMLElement>('[data-turn]')) { if (s.offsetTop - pane.offsetTop > pane.scrollTop + 60) break; now = s.dataset.turn!; }
    jumpSel.value = now;
  }, { passive: true });

  const wideBtn = $('#wide');
  wideBtn.onclick = () => {
    const on = document.body.classList.toggle('wide');
    wideBtn.setAttribute('aria-pressed', String(on));
    wideBtn.textContent = on ? 'Show text' : 'Expand';
    if (!on) setTab(tab);
  };
  $('#more').onclick = () => $('#more').setAttribute('aria-expanded', String(document.body.classList.toggle('more')));


  const handleKey = (key: string) => {
    if (key === 'Escape') setMode('follow');
    else if (key === ' ') (playing ? pause() : play());
    else if (key === 'ArrowRight') $('#fwd').click();
    else if (key === 'ArrowLeft') $('#back').click();
    else if (key === 'f') setMode('follow');
    else if (key === 'o') setMode('orbit');
    else if (key === 'k') setMode('walk');
    else if (key === 'v') wideBtn.click();
  };
  stage.onKey = handleKey;
  addEventListener('keydown', (e) => {
    if (['SELECT', 'INPUT', 'TEXTAREA'].includes((e.target as HTMLElement).tagName) || run?.mode === 'words') return;
    if ([' ', 'ArrowLeft', 'ArrowRight'].includes(e.key)) e.preventDefault();
    handleKey(e.key);
  });

  stage.onHover = (hit) => {
    const factId = hit && snap ? hit.fact ?? snap.entityFacts(hit.id) : null;
    const fact = factId ? snap!.facts[factId] : null;
    const html = hit && !touch.matches ? `<b>${esc((factId ?? hit.id).replace(/_/g, ' '))}</b> ${fact ? esc(fact.description) : ''}` : '';
    if (html !== hoverHtml) { hoverHtml = html; updateLine(); }
  };

  loadRuns();
}
