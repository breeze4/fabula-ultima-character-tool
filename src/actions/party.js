import { ZERO_NAME_ACTIONS, ZERO_NAME_ORIGINS } from '../data/rules.js';
import { getHero, getState, saveState } from '../state.js';
import { render } from '../ui/render.js';
import { toast } from '../ui/utils.js';

export function genZeroName() {
  const action = ZERO_NAME_ACTIONS[Math.floor(Math.random() * ZERO_NAME_ACTIONS.length)];
  const origin = ZERO_NAME_ORIGINS[Math.floor(Math.random() * ZERO_NAME_ORIGINS.length)];
  getHero().zeroPower.name = `${action} ${origin}`;
  saveState();
  render();
}

export function adjZeroClock(delta) {
  const zeroPower = getHero().zeroPower;
  zeroPower.clock = Math.max(0, Math.min(6, zeroPower.clock + delta));
  saveState();
  render();
}

export function unleashZero() {
  const zeroPower = getHero().zeroPower;
  if (zeroPower.clock < 6) return;
  zeroPower.clock = 0;
  toast(`UNLEASHED ZERO POWER: ${zeroPower.name}!`, 'gold');
  saveState();
  render();
}

export function adjClock(index, delta) {
  const clock = getState().clocks[index];
  if (!clock) return;
  clock.filled = Math.max(0, Math.min(clock.sections, clock.filled + delta));
  saveState();
  render();
}

export function removeClock(index) {
  getState().clocks.splice(index, 1);
  saveState();
  render();
}
