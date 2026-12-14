// SPDX-License-Identifier: LicenseRef-Bitcoin-Arena-1.0
// Copyright (c) 2026 The Bitcoin Arena authors. See LICENSE.
// ROCK PAPER SCISSORS' CLIENT VERSION 15: version 14 in which no one seat says how many players sit at a table (bitcoin-arena kanban #3940,
// audit h2h-a9-1-1). Version 14 counted a table from the FIRST listed seat alone (liveCount: seatsOf(id)[0], GET /api/round-result
// players.length), took the larger of that and the lobby line's first "N joined" (also one seat's word), and never asked again once that
// count said "full". One lying seat at the head of the join link marked the table where a real player waited as full - a newcomer was
// steered to an empty table, both played alone, the round was VOID - and saying "2 players" for every round left no table to tap.
// - ONE HOST, ONE VOTE: a table's count is asked of every listed host (its first address: the paths and ports of one server are one seat),
//   at once, and a count stands only when at least two hosts give it (the one host of a list whose seats all sit on one host, as the live
//   seats do) and more hosts give it than any other count. A count that does not stand changes nothing, and never ends the asking.
// - THE LOBBY LINE THE SAME WAY: its "N joined, M playing (says <seat>)" parts are each a seat's word, counted by host by the same rule (a
//   line of one count naming no seat is that count, as before).
// Written from client/index-v14.html.
//
//   node tools/build-client-v15.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { FORBIDDEN } from './build-client-v4.mjs';

const V14 = new URL('../client/index-v14.html', import.meta.url);
const OUT = new URL('../client/index-v15.html', import.meta.url);

function once(text, from, to) {
  const n = text.split(from).length - 1;
  if (n !== 1) throw new Error(`expected once, found ${n}: ${from.slice(0, 80)}`);
  return text.replace(from, () => to);
}

const JOINED_V14 = "    const joinedOf = (line) => { const m = String(line || '').match(/(\\d+) joined/); return m ? Number(m[1]) : 0; };\n";
const JOINED_V15 = "    // VERSION 15: NO ONE SEAT SAYS HOW MANY SIT AT A TABLE. A host is one vote (the paths and ports of one server are one seat); a count stands\n"
  + "    // when at least two hosts give it (the one host of a list whose seats all sit on one host) and more hosts give it than any other count\n"
  + "    const hostOf = (u) => { try { const x = new URL(String(u).trim()); if (x.hostname) return x.hostname.toLowerCase().replace(/\\.+$/, ''); } catch { /* not a URL */ } return String(u).trim().replace(/\\/+$/, ''); };\n"
  + "    const countOf = (said) => {   // said: [{ host, n }], a host's first word counted; the count that stands, or null\n"
  + "      const byHost = new Map();\n"
  + "      for (const x of said) if (Number.isInteger(x.n) && x.n >= 0 && !byHost.has(x.host)) byHost.set(x.host, x.n);\n"
  + "      const tally = new Map();\n"
  + "      for (const n of byHost.values()) tally.set(n, (tally.get(n) || 0) + 1);\n"
  + "      const r = [...tally.entries()].sort((a, b) => b[1] - a[1]), agree = Math.min(2, byHost.size);\n"
  + "      return r.length && r[0][1] >= agree && (r.length === 1 || r[0][1] > r[1][1]) ? r[0][0] : null;\n"
  + "    };\n"
  + "    // the lobby line names each seat's count (\"N joined, M playing (says <seat>)\"); a line of one count naming no seat is that count\n"
  + "    const joinedOf = (line) => {\n"
  + "      const text = String(line || '');\n"
  + "      const said = [...text.matchAll(/(\\d+) joined(?:, \\d+ playing)? \\(says ([^)]*)\\)/g)].map((m) => ({ host: hostOf(m[2]), n: Number(m[1]) }));\n"
  + "      if (!said.length) { const m = text.match(/(\\d+) joined/); return m ? Number(m[1]) : 0; }\n"
  + "      const n = countOf(said);\n"
  + "      return n === null ? 0 : n;\n"
  + "    };\n";

const ASK_V14 = "      const n = seatsOf(id)[0];\n"
  + "      if (!n) return;\n";
const ASK_V15 = "      // VERSION 15: every listed host is asked (its first address), not the first seat alone\n"
  + "      const hosts = new Map();\n"
  + "      for (const u of seatsOf(id)) { const h = hostOf(u); if (u && !hosts.has(h)) hosts.set(h, u); }\n"
  + "      if (!hosts.size) return;\n";
const FETCH_V14 = "        let got = null;\n"
  + "        try {\n"
  + "          const r = await fetch(String(n).replace(/\\/+$/, '') + '/api/round-result?round=' + id, { cache: 'no-store', signal: AbortSignal.timeout(timeoutMs) });\n"
  + "          if (r.ok) { const j = await r.json(); got = (j.players || []).length; }\n"
  + "        } catch {  }\n"
  + "        if (got === null) { c.misses += 1; c.until = Date.now() + backoff(c.misses); }\n"
  + "        else { c.misses = 0; c.until = Date.now() + COUNT_EVERY_MS; liveSeat.set(id, got); if (got >= ((A.headToHead && A.headToHead.players) || 2)) c.done = true; }\n";
const FETCH_V15 = "        const said = await Promise.all([...hosts].map(async ([host, n]) => {\n"
  + "          try {\n"
  + "            const r = await fetch(String(n).replace(/\\/+$/, '') + '/api/round-result?round=' + id, { cache: 'no-store', signal: AbortSignal.timeout(timeoutMs) });\n"
  + "            if (r.ok) { const j = await r.json(); return { host, n: Array.isArray(j.players) ? j.players.length : 0 }; }\n"
  + "          } catch {  }\n"
  + "          return null;\n"
  + "        }));\n"
  + "        const heard = said.filter(Boolean), got = heard.length ? countOf(heard) : null;\n"
  + "        if (!heard.length) { c.misses += 1; c.until = Date.now() + backoff(c.misses); }\n"
  + "        else { c.misses = 0; c.until = Date.now() + COUNT_EVERY_MS;\n"
  + "          // a count no two hosts agree on changes nothing, and never ends the asking\n"
  + "          if (got !== null) { liveSeat.set(id, got); if (got >= ((A.headToHead && A.headToHead.players) || 2)) c.done = true; } }\n";

export function buildV15(v14) {
  let s = v14;
  s = once(s, JOINED_V14, JOINED_V15);
  s = once(s, ASK_V14, ASK_V15);
  s = once(s, FETCH_V14, FETCH_V15);
  return s;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const out = buildV15(readFileSync(V14, 'utf8'));
  const left = out.split('\n').map((l, i) => [i + 1, l]).filter(([, l]) => FORBIDDEN.test(l));
  if (left.length) throw new Error(`still in the file: ${left.slice(0, 5).map(([n, l]) => `${n}: ${l.trim().slice(0, 80)}`).join(' | ')}`);
  writeFileSync(OUT, out);
  console.log(`client/index-v15.html written (${out.length} bytes)`);
}
