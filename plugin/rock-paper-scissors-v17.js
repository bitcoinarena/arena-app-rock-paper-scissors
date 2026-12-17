// GENERATED for bitcoin-arena kanban #4885 from parts-v40-1213/rock-paper-scissors-v17-18312e18fd554e0f.manifest.hex - do not edit by hand. PUBLIC BYTES ONLY.
// rock-paper-scissors's GameManifest version 17 (protocol 40): version 16 with the hosted client the tree builds (the fixes merged since version 16),
// its developer the release key set 2 of 3, signed by keys 7ef3d6e6 and ce8d1ee7; the same developer as version 16, so no handover.
// game_id f73fa0eb3f71e5584db11ecb8642ba7ceff952f004e7b66ba9563414089f2c42
import { readFileSync } from 'node:fs';
import { GAME as PREV } from './rock-paper-scissors-v16.js';
import { decodeManifest, gameIdOf } from 'arena-sdk/manifest';
import { fromHex } from 'arena-sdk/hash';
export const MANIFEST_V17_HEX = '1c00010013726f636b2d70617065722d73636973736f72732688a7e16858e564f310c5ce4d00845bee70d9da0024e168b139541fb97801a7000000118842175c7ff0a02d32f20686f50fc847f5d1dba2dd55729eca45c0d78f138ccf030001f86afd62734989cca3004021d00879af5d57008958908ca28973100625d7f03100010d562087b31feef63e89c7b558f725f6ca44a1eb1e88f5c2779ea8055ae3617200000000000000000000010304000000020001864a9b7f8459f142813efb7fdc4d9f9ad5b142816954ed48e78bd532c78332f5a5dc55c1ffef31fae9b7450fb687334675089bb33aea54c667e233c9b3c237790203000000000001d4c00c0013526f636b2050617065722053636973736f7273000000000000000000000000000000000000000000000000000000000000000000057461626c650000010d000102000000000000ea600000000000013880000000000200020000000000000000000000000000006405a00e0000020200280f02035fca22462162d1b75cea8cee12684243eac20ddaba11466c6dc392e5b6c7fe957ef3d6e6471b36e771da1e6e29432907ef22e35e422e8bf2893d55cec5c4c78ece8d1ee7c371883e7c2e843f243ee6c648d3952a14f9e1eabf71e8cc5a90c89202019651623b58d3f0c818b04f3692e549225f3747dfd49477eeec61f3f83e667d21bff2b489cefa56168c4108278954b7e13c8e23e5baf8d97de9c2e7dc1b1f7904020a47eaa7864f7b72bb1335947f04ff215b0110f27a9a9f6b20bbdefb5fa4a5a23f9a82fc6c087aa887ea0ef8a261043f8552e187be250c35c59fcdadd1ef0c0e';
export const MANIFEST_V17 = decodeManifest(fromHex(MANIFEST_V17_HEX));
export const GAME_ID_V17 = gameIdOf(MANIFEST_V17);
const HOSTED = new URL('../hosted-v17/', import.meta.url);
const hosted = JSON.parse(readFileSync(new URL('hosted.json', HOSTED), 'utf8'));
/** What a launcher loads from this module (ARENA_APPS): version 16's registration under version 17's manifest, with its hosted client. */
export const GAME = Object.freeze({ ...PREV, manifest: MANIFEST_V17, gameId: GAME_ID_V17, clientUrls: [new URL('client.html', HOSTED).href],
  assets: hosted.assets.map((a) => ({ url: new URL(a.file, HOSTED).href, type: a.type, hash: a.hash })) });
