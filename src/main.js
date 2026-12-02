import './styles.css';
import * as actions from './actions/index.js';
import * as storage from './storage.js';
import * as modals from './ui/modals.js';
import { initHeroSwitcher, render, switchTab } from './ui/render.js';
import { closeModal, initModalOverlay, toast } from './ui/utils.js';

// Expose UI event handlers referenced by inline template attributes
Object.assign(window, actions, modals, storage, {
  switchTab,
  closeModal,
  render,
  toast,
});

initModalOverlay();
initHeroSwitcher();
render();
