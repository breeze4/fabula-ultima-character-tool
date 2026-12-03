import { getHero, getState, saveState, setState } from './state.js';
import { render } from './ui/render.js';
import { toast } from './ui/utils.js';
import { syncHeroToUrl } from './urlSync.js';

async function writeToClipboard(text) {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text);
    return;
  }
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.style.position = 'fixed';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);
  textarea.select();
  document.execCommand('copy');
  textarea.remove();
}

export async function copyHeroUrl() {
  const hero = getHero();
  const url = await syncHeroToUrl(hero);
  if (!url) {
    return toast('Failed to encode hero URL.', 'danger');
  }

  try {
    await writeToClipboard(url);
    toast(`Copied ${hero.name} URL to clipboard!`, 'gold');
  } catch {
    toast(`Updated address bar with ${hero.name} URL — copy it from your browser bar.`, 'info');
  }
}

export function exportJSON() {
  const blob = new Blob([JSON.stringify(getState(), null, 2)], {
    type: 'application/json',
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'fabula_ultima_party.json';
  link.click();
  URL.revokeObjectURL(url);
  toast('Exported party JSON!', 'success');
}

export function importJSON(event) {
  const file = event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = loadEvent => {
    try {
      const parsed = JSON.parse(loadEvent.target.result);
      if (parsed && Array.isArray(parsed.heroes) && parsed.heroes.length > 0) {
        setState(parsed);
        saveState();
        render();
        toast('Imported party JSON!', 'success');
      } else {
        toast('Invalid JSON format.', 'danger');
      }
    } catch {
      toast('Failed to parse JSON.', 'danger');
    }
  };
  reader.readAsText(file);
  event.target.value = '';
}
