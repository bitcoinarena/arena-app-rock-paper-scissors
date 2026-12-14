// Audit h2h a9-1-1: the RPS client (v14) counts a table's players from the FIRST listed seat alone (liveCount: seatsOf(id)[0],
// GET /api/round-result players.length), takes the larger of that and the lobby line, and never asks again once it says "full".
// One lying seat at the head of the join link marks the table where a real player waits as full: a newcomer is steered to an
// empty table (both play alone, VOID), and saying "2 players" for every round leaves no table to tap.
// The client runs here as client-v13.test.js runs it: its own script in a vm sandbox, the page's ARENA_GAME and the clock the test's.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const V15 = readFileSync(new URL('../client/index-v15.html', import.meta.url), 'utf8');
const UNDER = process.env.RPS_CLIENT ? readFileSync(new URL('../' + process.env.RPS_CLIENT, import.meta.url), 'utf8') : V15;
const SCRIPT = UNDER.slice(UNDER.lastIndexOf('<script>') + 8, UNDER.lastIndexOf('</script>'));
const T = 1_000_000;
const SEATS = ['https://seat-1/', 'https://seat-2/', 'https://seat-3/'];

// `seat(host, id)` answers GET /api/round-result at each seat
function client({ rows, seat }) {
  let now = T;
  const drawn = [], intervals = [], asks = [];
  const el = () => ({ addEventListener() {}, setAttribute() {}, style: {}, textContent: '', classList: { add() {}, remove() {} } });
  const A = {
    headToHead: { players: 2 }, clientHash: 'c', game: { id: 'g' }, back() {},
    rows: () => rows(now - T), allRows: () => rows(now - T),
    hiddenAll: () => [], hidden: () => false,
    result: async () => null, reveals: async () => ({}),
    reveal: async () => ({ ok: true }), hide: () => true, here: async () => ({ others: [] }),
  };
  const parent = { ARENA_GAME: A, ARENA_ROW_NODES: () => SEATS, ARENA_JOIN: null, location: { search: '' } };
  const window = { parent, RpsView: {
    hands() {}, none() {},
    chrome: () => ({ kind() {}, verdict() {}, toast() {}, demo() {} }),
    mount: () => ({ draw: (s) => drawn.push(JSON.parse(JSON.stringify(s))) }),
  } };
  const fetch = async (url) => {
    const u = new URL(url), id = u.searchParams.get('round');
    asks.push({ host: u.host, id, t: now - T });
    const j = seat(u.host, id);
    return j ? { ok: true, json: async () => j } : { ok: false, status: 404 };
  };
  const document = { getElementById: () => el(), querySelector: () => el(), createElement: () => el(), addEventListener() {}, body: { appendChild() {}, classList: { add() {}, remove() {} } } };
  const ctx = vm.createContext({
    window, document, console: { log() {}, warn() {} }, fetch, AbortSignal: { timeout: () => null }, URLSearchParams, URL,
    Uint8Array, Promise, JSON, Math, Number, String, Object, Array, Map, Set, Error,
    crypto: { getRandomValues: (b) => { b[0] = 0; return b; } },
    Date: { now: () => now },
    loadStage: () => new Promise(() => {}),
    setTimeout: () => 0, clearTimeout() {}, setInterval: (f, ms) => { intervals.push({ f, ms, next: now + ms }); return 0; },
  });
  vm.runInContext(SCRIPT, ctx);
  const flush = async () => { for (let i = 0; i < 20; i++) await new Promise((r) => setImmediate(r)); };
  const until = async (ms) => { while (now - T < ms) { now += 250; for (const x of intervals) if (now >= x.next) { x.next += x.ms; x.f(); } await flush(); } };
  return { drawn, asks, until };
}

test('one lying first seat does not mark the table a real player waits at as full (the newcomer is seated with her)', async () => {
  // one slot, two tables: at "wait" a real player already sits (the lobby line and the honest seats say 1), "empty" has nobody
  const rows = (t) => [
    { id: 'wait', joinable: true, entryCloseMs: T + 9000, line: '1 joined', free: true, stakeSats: 0 },
    { id: 'empty', joinable: true, entryCloseMs: T + 9000, line: '0 joined', free: true, stakeSats: 0 },
  ].map((r) => ({ ...r, entryCloseMs: T + Math.max(9000, t + 4000) }));
  const honest = (id) => ({ players: id === 'wait' ? [{ entry: 'e1' }] : [] });
  const c = client({ rows, seat: (host, id) => (host === 'seat-1' ? { players: [{ entry: 'x1' }, { entry: 'x2' }] } : honest(id)) });
  await c.until(6000);
  const picks = c.drawn.filter((s) => s.phase === 'pick');
  const last = picks.at(-1);
  console.log('  MEASURED asks by seat:', JSON.stringify(Object.fromEntries(SEATS.map((s) => [new URL(s).host, c.asks.filter((a) => a.host === new URL(s).host).length]))),
    'tables offered:', JSON.stringify(picks.map((s) => s.id)));
  assert.ok(last, 'a table is offered');
  assert.equal(last.id, 'wait', `the newcomer is offered the table where the real player waits, not '${last && last.id}' on seat-1's word alone`);
});

test('one lying first seat saying "2 players" for every round does not leave the player without a table', async () => {
  const lobby = (t) => {
    const out = [];
    for (let k = Math.floor((t - 8000) / 8000); k * 8000 <= t + 25000; k++) {
      const close = T + k * 8000 + 5000;
      if (close <= T + t - 8000) continue;
      for (let i = 0; i < 4; i++) out.push({ id: `r${k}x${i}`, joinable: true, entryCloseMs: close, line: '0 joined', free: true, stakeSats: 0 });
    }
    return out;
  };
  const c = client({ rows: lobby, seat: (host) => (host === 'seat-1' ? { players: [{ entry: 'x1' }, { entry: 'x2' }] } : { players: [] }) });
  await c.until(40000);
  // from 10 s on: how much of the time the player had a table to tap (each draw is a state change; count the time in each state)
  const states = c.drawn;
  const none = states.filter((s) => s.phase === 'none').length, pick = states.filter((s) => s.phase === 'pick').length;
  console.log('  MEASURED state changes: pick', pick, 'none', none, 'last', states.at(-1) && states.at(-1).phase);
  assert.equal(states.at(-1).phase, 'pick', 'with every honest seat saying the tables are empty, a table is offered');
  assert.equal(none, 0, 'the player is never left without a table on one seat\'s word');
});
