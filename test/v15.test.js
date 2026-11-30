// SPDX-License-Identifier: LicenseRef-Bitcoin-Arena-1.0
// Copyright (c) 2026 The Bitcoin Arena authors. See LICENSE.
// VERSION 15 (bitcoin-arena kanban #4044): version 14 in every term under a new game id - only the version and the parent differ, so
// its rounds play exactly as version 14's; the signed manifest stands on version 14 and the app hosts it.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { MANIFEST_V14, GAME_ID_V14, GAME as V14, RPS_ROUND_FIELDS_V14 } from '../plugin/rock-paper-scissors-v14.js';
import { MANIFEST_V15, GAME_ID_V15, GAME, RPS_ROUND_FIELDS_V15 } from '../plugin/rock-paper-scissors-v15.js';
import { manifestV15Body } from '../tools/sign-manifest-v15.mjs';
import { encodeManifestBody, manifestStands } from 'arena-sdk/manifest';
import { verifyEd25519 } from 'arena-sdk/ed25519';
import { toHex } from 'arena-sdk/hash';

test('#4044 version 15 is version 14 in every term but version and parent, signed by the same key, and stands on it', () => {
  const { version: a, parentManifestId: pa, signature: sa, ...rest15 } = MANIFEST_V15;
  const { version: b, parentManifestId: pb, signature: sb, ...rest14 } = MANIFEST_V14;
  void sa; void sb; void pb;
  assert.equal(a, 15); assert.equal(b, 14);
  assert.equal(toHex(pa), toHex(GAME_ID_V14));
  assert.deepEqual(rest15, rest14, 'every other term is version 14\'s');
  assert.notEqual(toHex(GAME_ID_V15), toHex(GAME_ID_V14));
  assert.equal(toHex(encodeManifestBody(MANIFEST_V15)), toHex(encodeManifestBody(manifestV15Body())), 'the signed bytes are the tool\'s body');
  const stands = manifestStands(MANIFEST_V15, { verify: verifyEd25519, parentOf: (id) => (toHex(id) === toHex(GAME_ID_V14) ? MANIFEST_V14 : null) });
  assert.ok(stands.ok, stands.why);
});

test('#4044 its registration is version 14\'s under the new id, and app.json hosts it', () => {
  assert.deepEqual([...GAME.cores.keys()], [...V14.cores.keys()]);
  assert.deepEqual(GAME.clientUrls, V14.clientUrls);
  assert.equal(toHex(GAME.gameId), toHex(GAME_ID_V15));
  assert.deepEqual({ ...RPS_ROUND_FIELDS_V15, gameId: null }, { ...RPS_ROUND_FIELDS_V14, gameId: null });
  const app = JSON.parse(readFileSync(new URL('../app.json', import.meta.url), 'utf8'));
  assert.ok(app.registrations.includes('plugin/rock-paper-scissors-v15.js'));
});
