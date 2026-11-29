// SPDX-License-Identifier: LicenseRef-Bitcoin-Arena-1.0
// Copyright (c) 2026 The Bitcoin Arena authors. See LICENSE.
// VERSION 15'S CLIENT (bitcoin-arena kanban #3940, audit h2h-a9-1-1): no one seat says how many players sit at a table. The seats' live
// count (liveCount) and the lobby line are counted one vote a host, as test/audit-h2h-a9-1-1.test.js runs the whole client; here the
// file itself, the lobby line's count and the live seats' one-host list.
// RPS_CLIENT=client/index-v14.html runs the lobby-line checks on version 14 (they fail there: the first seat's count is taken).
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { buildV15 } from '../tools/build-client-v15.mjs';
import { FORBIDDEN } from '../tools/build-client-v4.mjs';

const V14 = readFileSync(new URL('../client/index-v14.html', import.meta.url), 'utf8');
const V15 = readFileSync(new URL('../client/index-v15.html', import.meta.url), 'utf8');
const UNDER = process.env.RPS_CLIENT ? readFileSync(new URL('../' + process.env.RPS_CLIENT, import.meta.url), 'utf8') : V15;

test('the file is what the tool writes', () => { assert.equal(buildV15(V14), V15, 'client/index-v15.html is out of date: run tools/build-client-v15.mjs'); });
test('no name, ticket number or old project name is left in the file', () => {
  assert.deepEqual(V15.split('\n').filter((l) => FORBIDDEN.test(l)).map((l) => l.trim().slice(0, 60)), []);
});

// the client's joinedOf (and what it stands on), cut from the file
const joinedOf = (() => {
  const end = UNDER.indexOf('    const joinedOf = (line) =>');
  const start = UNDER.lastIndexOf('    const MATCH_CONTINUE_MS', end);
  const stop = UNDER.indexOf('    const CLOSING_MS', end);
  assert.ok(start > 0 && end > start && stop > end, 'the client has joinedOf');
  return new Function(`${UNDER.slice(UNDER.indexOf('\n', start) + 1, stop)}\nreturn joinedOf;`)();
})();
const said = (...xs) => xs.map(([n, seat]) => `${n} joined, 0 playing (says ${seat})`).join('; ');

test('the lobby line: the first seat\'s count alone does not stand against the other seats\'', () => {
  assert.equal(joinedOf(said([2, 'https://seat-1/'], [1, 'https://seat-2/'], [1, 'https://seat-3/'])), 1);
  assert.equal(joinedOf(said([2, 'https://seat-1/'], [0, 'https://seat-2/'], [0, 'https://seat-3/'])), 0);
});

test('the lobby line: paths of one box are one vote', () => {
  const line = said([2, 'http://evil/a'], [2, 'http://evil/b'], [2, 'http://evil/c'], [1, 'https://seat-1/'], [1, 'https://seat-2/']);
  assert.equal(joinedOf(line), 1);
});

test('the lobby line: the live seats on one host, and a line naming no seat, read as before', () => {
  assert.equal(joinedOf(said([1, 'https://h.example/guardian-1'], [1, 'https://h.example/guardian-2'])), 1);
  assert.equal(joinedOf(said([1, 'https://seat-1/'])), 1);
  assert.equal(joinedOf('1 joined'), 1);
  assert.equal(joinedOf(''), 0);
});
