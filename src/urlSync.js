import { BASIC_ARMOR } from './data/equipment.js';

const HASH_PARAM = 'hero';

function bytesToBase64Url(bytes) {
  let binary = '';
  const chunkSize = 0x8000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    const chunk = bytes.subarray(i, i + chunkSize);
    binary += String.fromCharCode(...chunk);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function base64UrlToBytes(b64url) {
  const padded = b64url.replace(/-/g, '+').replace(/_/g, '/') + '='.repeat((4 - (b64url.length % 4)) % 4);
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

async function readStreamToBytes(stream) {
  const reader = stream.getReader();
  const chunks = [];
  let total = 0;

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    chunks.push(value);
    total += value.length;
  }

  const out = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    out.set(chunk, offset);
    offset += chunk.length;
  }
  return out;
}

async function compressBytes(bytes) {
  const stream = new CompressionStream('deflate-raw');
  const writer = stream.writable.getWriter();
  writer.write(bytes);
  writer.close();
  return readStreamToBytes(stream.readable);
}

async function decompressBytes(bytes) {
  const stream = new DecompressionStream('deflate-raw');
  const writer = stream.writable.getWriter();
  writer.write(bytes);
  writer.close();
  return readStreamToBytes(stream.readable);
}

/**
 * Encode a single hero object into a compact URL-safe token (`v1.<base64url>`).
 */
export async function encodeHero(hero) {
  const utf8 = new TextEncoder().encode(JSON.stringify(hero));
  if (typeof CompressionStream === 'function') {
    const compressed = await compressBytes(utf8);
    return `v1.${bytesToBase64Url(compressed)}`;
  }
  return `v0.${bytesToBase64Url(utf8)}`;
}

/**
 * Decode a single hero object from an encoded token (`v1.<...>` or `v0.<...>`).
 * Returns null if invalid or corrupted.
 */
export async function decodeHero(token) {
  if (!token || typeof token !== 'string') return null;

  try {
    let utf8Bytes;
    if (token.startsWith('v1.')) {
      if (typeof DecompressionStream !== 'function') return null;
      const compressed = base64UrlToBytes(token.slice(3));
      utf8Bytes = await decompressBytes(compressed);
    } else if (token.startsWith('v0.')) {
      utf8Bytes = base64UrlToBytes(token.slice(3));
    } else {
      return null;
    }

    const parsed = JSON.parse(new TextDecoder().decode(utf8Bytes));
    return normalizeHero(parsed);
  } catch {
    return null;
  }
}

/**
 * Validate and fill sensible defaults for a decoded single hero object.
 */
export function normalizeHero(hero) {
  if (
    !hero ||
    typeof hero !== 'object' ||
    typeof hero.id !== 'string' ||
    typeof hero.name !== 'string' ||
    !hero.attributes ||
    typeof hero.attributes !== 'object'
  ) {
    return null;
  }

  return {
    pronouns: '',
    identity: '',
    theme: '',
    origin: '',
    statuses: [],
    higherHp: false,
    dancerChoice: 'mp',
    misc: { hp: 0, mp: 0, ip: 0, def: 0, mdef: 0, init: 0 },
    hp: 30,
    mp: 30,
    ip: 6,
    fp: 3,
    zenit: 0,
    xp: 0,
    classes: [],
    heroicSkills: [],
    spells: [],
    customSpells: [],
    chanter: { volume: 'low', key: 'wind', tone: 'calm' },
    dancer: { dances: [], active: '' },
    symbolist: { activeSymbols: [] },
    equipment: {
      mainHand: null,
      offHand: null,
      armor: { ...BASIC_ARMOR[0] },
      accessory: null,
    },
    backpack: [],
    bonds: [],
    quirk: { id: 'none', notes: '' },
    zeroPower: { name: '', trigger: '', effectId: 'zero_remedy', clock: 0 },
    ...hero,
  };
}

/**
 * Extract the `#hero=...` token from a URL hash string.
 */
export function extractHeroTokenFromHash(hash) {
  if (!hash || typeof hash !== 'string') return null;
  const cleaned = hash.startsWith('#') ? hash.slice(1) : hash;
  if (!cleaned) return null;
  const params = new URLSearchParams(cleaned);
  return params.get(HASH_PARAM);
}

/**
 * Insert or update a single hero in `state.heroes` without modifying other heroes,
 * and make that hero active.
 */
export function upsertHeroIntoState(state, hero) {
  const existingIndex = state.heroes.findIndex(h => h.id === hero.id);
  const action = existingIndex >= 0 ? 'updated' : 'added';

  if (existingIndex >= 0) {
    state.heroes[existingIndex] = hero;
  } else {
    state.heroes.push(hero);
  }
  state.activeHeroId = hero.id;
  state.lastRoll = null;

  return { action, hero };
}

let syncSequence = 0;
let lastWrittenHash = '';

/**
 * Encode the active hero into `window.location.hash` via `replaceState` (non-blocking, latest-wins).
 */
export async function syncHeroToUrl(hero) {
  if (typeof window === 'undefined' || !hero) return '';
  const seq = ++syncSequence;
  try {
    const token = await encodeHero(hero);
    if (seq !== syncSequence) return '';
    const nextHash = `#${HASH_PARAM}=${token}`;
    lastWrittenHash = nextHash;
    if (window.location.hash !== nextHash) {
      window.history.replaceState(null, '', nextHash);
    }
    return `${window.location.origin}${window.location.pathname}${nextHash}`;
  } catch (err) {
    console.error('Failed to sync hero to URL:', err);
    return '';
  }
}

export function isSelfWrittenHash(hash) {
  return Boolean(hash && hash === lastWrittenHash);
}
