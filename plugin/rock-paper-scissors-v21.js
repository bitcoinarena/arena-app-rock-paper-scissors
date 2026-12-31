// GENERATED for bitcoin-arena kanban #6083 by tools/manifest-v40/plugin-module.mjs from the combined manifest - do not edit by hand. PUBLIC BYTES ONLY.
// rock-paper-scissors's GameManifest version 21 (protocol 40): version 20 with the hosted client the tree builds,
// its developer the release key set 2 of 3, signed by key 7ef3d6e6 - RELEASE KEY 2 ALONE: TESTNET ONLY (kanban #5124); the same developer as version 20, so no handover.
// game_id 5b3ce864cf82eb9cd09ad6bf703c689a6ec1e9b0b183d161a19c8c805fe491d3
import { readFileSync } from 'node:fs';
import { GAME as PREV } from './rock-paper-scissors-v20.js';
import { decodeManifest, gameIdOf } from 'arena-sdk/manifest';
import { fromHex } from 'arena-sdk/hash';
export const MANIFEST_V21_HEX = '1c00010013726f636b2d70617065722d73636973736f72732688a7e16858e564f310c5ce4d00845bee70d9da0024e168b139541fb97801a700000015e7a4472536322c80f04782292d40e4596476e680dc457999df8ad5466890f983030001f86afd62734989cca3004021d00879af5d57008958908ca28973100625d7f03100010d562087b31feef63e89c7b558f725f6ca44a1eb1e88f5c2779ea8055ae3617200000000000000000000010304000000020001c9b36083020df1e63ff1558b256d80695d41fcc50fc8bc5a559028fa56b3d6b0a5dc55c1ffef31fae9b7450fb687334675089bb33aea54c667e233c9b3c237790203000000000001d4c00c0013526f636b2050617065722053636973736f7273000000000000000000000000000000000000000000000000000000000000000000057461626c650000010d000102000000000000ea600000000000013880000000000200020000000000000000000000000000006405a00e0000020200280f02035fca22462162d1b75cea8cee12684243eac20ddaba11466c6dc392e5b6c7fe957ef3d6e6471b36e771da1e6e29432907ef22e35e422e8bf2893d55cec5c4c78ece8d1ee7c371883e7c2e843f243ee6c648d3952a14f9e1eabf71e8cc5a90c8920101596d04a563f9027b8c7724f31aac4f6b350cf56a0275dda80249169e8536b71d610bb155c288895dbb78f1bc8ded39cc201845075a3e7a785e5df9ad46ca8b05';
export const MANIFEST_V21 = decodeManifest(fromHex(MANIFEST_V21_HEX));
export const GAME_ID_V21 = gameIdOf(MANIFEST_V21);
const HOSTED = new URL('../hosted-v21/', import.meta.url);
const hosted = JSON.parse(readFileSync(new URL('hosted.json', HOSTED), 'utf8'));
/** What a launcher loads from this module (ARENA_APPS): version 20's registration under version 21's manifest, with its hosted client. */
export const GAME = Object.freeze({ ...PREV, manifest: MANIFEST_V21, gameId: GAME_ID_V21, clientUrls: [new URL('client.html', HOSTED).href],
  assets: hosted.assets.map((a) => ({ url: new URL(a.file, HOSTED).href, type: a.type, hash: a.hash })) });
