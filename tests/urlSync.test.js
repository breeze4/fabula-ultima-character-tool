import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { createCorranVale, createDefaultState, createSeraphinaVance } from '../src/data/presets.js';
import {
  decodeHero,
  encodeHero,
  extractHeroTokenFromHash,
  upsertHeroIntoState,
} from '../src/urlSync.js';

describe('Single-character URL encoding & decoding', () => {
  it('round-trips a full hero including Unicode text cleanly and compactly', async () => {
    const hero = createCorranVale();
    hero.identity = 'Cursed Shapeshifter & Soul-Mender — Keeper of the Wilds 🌿';
    hero.hp = 19;
    hero.zenit = 999;

    const token = await encodeHero(hero);
    assert.ok(token.startsWith('v1.'), 'uses deflate-raw v1 compression');
    assert.match(token, /^v1\.[A-Za-z0-9_-]+$/, 'produces URL-safe base64url characters only');
    assert.ok(token.length < 1500, `expected compact token, got ${token.length} chars`);

    const decoded = await decodeHero(token);
    assert.deepEqual(decoded, hero);
  });

  it('extracts #hero=... from hash fragments cleanly', () => {
    assert.equal(extractHeroTokenFromHash('#hero=v1.abc_123-XYZ'), 'v1.abc_123-XYZ');
    assert.equal(extractHeroTokenFromHash('#foo=1&hero=v1.xyz'), 'v1.xyz');
    assert.equal(extractHeroTokenFromHash(''), null);
    assert.equal(extractHeroTokenFromHash('#other=123'), null);
  });

  it('returns null on invalid or corrupted tokens', async () => {
    assert.equal(await decodeHero(''), null);
    assert.equal(await decodeHero('v1.not-valid-compressed-data!!!'), null);
    assert.equal(await decodeHero('v9.abc'), null);
    assert.equal(await decodeHero('v0.' + Buffer.from('{"bad":true}').toString('base64url')), null);
  });
});

describe('upsertHeroIntoState', () => {
  it('updates an existing hero in place without affecting other party members', () => {
    const state = createDefaultState();
    const updatedCorran = createCorranVale();
    updatedCorran.hp = 12;
    updatedCorran.identity = 'Updated From Obsidian Link';

    const result = upsertHeroIntoState(state, updatedCorran);
    assert.equal(result.action, 'updated');
    assert.equal(state.heroes.length, 2);
    assert.equal(state.activeHeroId, 'hero-corran');
    assert.equal(state.heroes[0].hp, 12);
    assert.equal(state.heroes[0].identity, 'Updated From Obsidian Link');
    // Seraphina Vance remains untouched
    assert.equal(state.heroes[1].id, 'hero-seraphina');
    assert.equal(state.heroes[1].name, 'Seraphina Vance');
  });

  it('adds a brand-new hero without overwriting existing roster', () => {
    const state = createDefaultState();
    const newHero = {
      ...createSeraphinaVance(),
      id: 'hero-lyra',
      name: 'Lyra Ashwind',
    };

    const result = upsertHeroIntoState(state, newHero);
    assert.equal(result.action, 'added');
    assert.equal(state.heroes.length, 3);
    assert.equal(state.activeHeroId, 'hero-lyra');
    assert.equal(state.heroes[2].name, 'Lyra Ashwind');
  });
});
