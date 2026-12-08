// GENERATED for bitcoin-arena kanban #3896 / #3989 from tools/manifest-v40/signed/rock-paper-scissors-v16-ee494a4ba3ff7c12.manifest.hex - do not edit by hand. PUBLIC BYTES ONLY.
// rock-paper-scissors's GameManifest version 16 (protocol 40): the body of bitcoin-arena tools/manifest-v40.mjs, its developer the release key set 2 of 3
// (ruling 12109), signed by keys 7ef3d6e6 and ce8d1ee7 and handed over by version 15's developer db57bd7a; a node verifies it and never signs.
// game_id 8842175c7ff0a02d32f20686f50fc847f5d1dba2dd55729eca45c0d78f138ccf
// Its hosted client (§25B, kanban #3980/#3991): the package in ../hosted-v16 (bitcoin-arena tools/hosted-games/client.mjs),
// whose client.html is the one the manifest names; the node hashes every file again at its start.
import { readFileSync } from 'node:fs';
import { GAME as V15, RPS_ROUND_FIELDS_V15 } from './rock-paper-scissors-v15.js';
import { decodeManifest, gameIdOf } from 'arena-sdk/manifest';
import { fromHex } from 'arena-sdk/hash';

export const MANIFEST_V16_HEX = '1c00010013726f636b2d70617065722d73636973736f72732688a7e16858e564f310c5ce4d00845bee70d9da0024e168b139541fb97801a700000010bb105b55f0c539ab3bd943486c93d589ba59fbe2f024c6e8f08379385998bec0030001f86afd62734989cca3004021d00879af5d57008958908ca28973100625d7f03100010d562087b31feef63e89c7b558f725f6ca44a1eb1e88f5c2779ea8055ae3617200000000000000000000010304000000020001e75b96698bf400582c999ee7ff009b9945df8b04be2fa3e3e9791ae8e543a354a5dc55c1ffef31fae9b7450fb687334675089bb33aea54c667e233c9b3c237790203000000000001d4c00c0013526f636b2050617065722053636973736f7273000000000000000000000000000000000000000000000000000000000000000000057461626c650000010d000102000000000000ea600000000000013880000000000200020000000000000000000000000000006405a00e0000020200280f02035fca22462162d1b75cea8cee12684243eac20ddaba11466c6dc392e5b6c7fe957ef3d6e6471b36e771da1e6e29432907ef22e35e422e8bf2893d55cec5c4c78ece8d1ee7c371883e7c2e843f243ee6c648d3952a14f9e1eabf71e8cc5a90c8920201d6d03809b39e6739492139f0b8e21118ce4a76edc17047de3267fd44497793f7e8d7c654b5aeb5b06f055b34a92e2d1b360734693ddb3fecf1c9deee6690af08021ce9f6cddbea243f01ab244e904f4fd65661e42734db2fca9756d6295b87c389caf7c6110c60625046463c18895d7e59faedf01edeee83f178b86b19d85d790b1001005bb2e5655bc5b70c83fd78e56e024178852360c2933859d6356cf94b2c178ad6c5e541d637305621428b154f11bdb2386a3a9244763aedb45e9e960e0063490d';
export const MANIFEST_V16 = decodeManifest(fromHex(MANIFEST_V16_HEX));
export const GAME_ID_V16 = gameIdOf(MANIFEST_V16);
const HOSTED = new URL('../hosted-v16/', import.meta.url);
const hosted = JSON.parse(readFileSync(new URL('hosted.json', HOSTED), 'utf8'));
/** What a launcher loads from this module (ARENA_APPS): version 15's registration under version 16's manifest, with its hosted client. */
// its cores are version 15's, marked to run under the version-40 rules its manifest requires (arena-node plugins.js, kanban #4453): a copy of
// each, since version 15's are handed frozen
const CORES = new Map([...V15.cores].map(([hash, core]) => [hash, { ...core, v40: true }]));
export const GAME = Object.freeze({ ...V15, cores: CORES, manifest: MANIFEST_V16, gameId: GAME_ID_V16, clientUrls: [new URL('client.html', HOSTED).href],
  assets: hosted.assets.map((a) => ({ url: new URL(a.file, HOSTED).href, type: a.type, hash: a.hash })) });
/** A version-16 round's fields: version 15's, under its game. */
export const RPS_ROUND_FIELDS_V16 = Object.freeze({ ...RPS_ROUND_FIELDS_V15, gameId: GAME_ID_V16 });
