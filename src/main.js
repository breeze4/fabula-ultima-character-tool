import './styles.css';
import * as actions from './actions/index.js';
import { getHero, getState, saveState } from './state.js';
import * as storage from './storage.js';
import * as modals from './ui/modals.js';
import { initHeroSwitcher, render, switchTab } from './ui/render.js';
import { initTooltips } from './ui/tooltip.js';
import { closeModal, initModalOverlay, toast } from './ui/utils.js';
import {
  decodeHero,
  extractHeroTokenFromHash,
  isSelfWrittenHash,
  syncHeroToUrl,
  upsertHeroIntoState,
} from './urlSync.js';

// Expose UI event handlers referenced by inline template attributes
Object.assign(window, actions, modals, storage, {
  switchTab,
  closeModal,
  render,
  toast,
});

async function loadHeroFromCurrentHash({ notify = true } = {}) {
  const token = extractHeroTokenFromHash(window.location.hash);
  if (!token) return false;

  const decoded = await decodeHero(token);
  if (!decoded) {
    if (notify) toast('Could not decode character from URL.', 'danger');
    return false;
  }

  const { action } = upsertHeroIntoState(getState(), decoded);
  saveState({ syncUrl: false });
  render();
  if (notify) {
    toast(
      action === 'updated'
        ? `Loaded "${decoded.name}" from URL (updated local copy).`
        : `Imported "${decoded.name}" from URL!`,
      'gold'
    );
  }
  return true;
}

async function boot() {
  initModalOverlay();
  initHeroSwitcher();
  initTooltips();

  const loadedFromHash = await loadHeroFromCurrentHash();
  if (!loadedFromHash) {
    render();
    syncHeroToUrl(getHero());
  }

  window.addEventListener('hashchange', () => {
    if (isSelfWrittenHash(window.location.hash)) return;
    loadHeroFromCurrentHash();
  });
}

boot();
