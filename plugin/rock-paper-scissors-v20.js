// GENERATED for bitcoin-arena kanban #5152 by tools/manifest-v40/plugin-module.mjs from the combined manifest - do not edit by hand. PUBLIC BYTES ONLY.
// rock-paper-scissors's GameManifest version 20 (protocol 40): version 19 with the hosted client the tree builds,
// its developer the release key set 2 of 3, signed by key 7ef3d6e6 - RELEASE KEY 2 ALONE: TESTNET ONLY (kanban #5124); the same developer as version 19, so no handover.
// game_id e7a4472536322c80f04782292d40e4596476e680dc457999df8ad5466890f983
import { readFileSync } from 'node:fs';
import { GAME as PREV } from './rock-paper-scissors-v19.js';
import { decodeManifest, gameIdOf } from 'arena-sdk/manifest';
import { fromHex } from 'arena-sdk/hash';
export const MANIFEST_V20_HEX = '1c00010013726f636b2d70617065722d73636973736f72732688a7e16858e564f310c5ce4d00845bee70d9da0024e168b139541fb97801a700000014b3521e6ae5306516929ff61f3aac8b78cc27946c4976992e110251320af2f9f3030001f86afd62734989cca3004021d00879af5d57008958908ca28973100625d7f03100010d562087b31feef63e89c7b558f725f6ca44a1eb1e88f5c2779ea8055ae3617200000000000000000000010304000000020001c2159d48339c5ab1dcf6a033a9e45c2a467794248c8511ab29b44fbf5f4ce731a5dc55c1ffef31fae9b7450fb687334675089bb33aea54c667e233c9b3c237790203000000000001d4c00c0013526f636b2050617065722053636973736f7273000000000000000000000000000000000000000000000000000000000000000000057461626c650000010d000102000000000000ea600000000000013880000000000200020000000000000000000000000000006405a00e0000020200280f02035fca22462162d1b75cea8cee12684243eac20ddaba11466c6dc392e5b6c7fe957ef3d6e6471b36e771da1e6e29432907ef22e35e422e8bf2893d55cec5c4c78ece8d1ee7c371883e7c2e843f243ee6c648d3952a14f9e1eabf71e8cc5a90c89201010b41812241923531a28cfdccdfc3c18d434d601c01911a9832a40457fedbcf84e1adbcb085483959cb2dde6e008a05499d5810797d9cc9b5d890bea01c4e7108';
export const MANIFEST_V20 = decodeManifest(fromHex(MANIFEST_V20_HEX));
export const GAME_ID_V20 = gameIdOf(MANIFEST_V20);
const HOSTED = new URL('../hosted-v20/', import.meta.url);
const hosted = JSON.parse(readFileSync(new URL('hosted.json', HOSTED), 'utf8'));
/** What a launcher loads from this module (ARENA_APPS): version 19's registration under version 20's manifest, with its hosted client. */
export const GAME = Object.freeze({ ...PREV, manifest: MANIFEST_V20, gameId: GAME_ID_V20, clientUrls: [new URL('client.html', HOSTED).href],
  assets: hosted.assets.map((a) => ({ url: new URL(a.file, HOSTED).href, type: a.type, hash: a.hash })) });
