import { createDefaultState } from './data/presets.js';
import { STORAGE_KEY } from './data/rules.js';
import { syncHeroToUrl } from './urlSync.js';

let state = loadState();

export function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.heroes) && parsed.heroes.length) {
        return parsed;
      }
    }
  } catch (err) {
    console.error('Failed to load state from localStorage:', err);
  }
  return createDefaultState();
}

export function getState() {
  return state;
}

export function setState(nextState) {
  state = nextState;
}

export function saveState({ syncUrl = true } = {}) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (err) {
    console.error('Failed to save state to localStorage:', err);
  }
  if (syncUrl) {
    syncHeroToUrl(getHero());
  }
}

export function getHero() {
  return state.heroes.find(h => h.id === state.activeHeroId) || state.heroes[0];
}
