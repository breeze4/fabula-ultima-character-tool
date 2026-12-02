import { BASIC_ARMOR, BASIC_SHIELDS, BASIC_WEAPONS } from '../data/equipment.js';
import { FORGE_MAX_SLOTS } from '../data/rules.js';
import { buildCustomWeaponForm, getForgeCost, getForgeSlotCount } from '../engine.js';
import { getHero, getState, saveState } from '../state.js';
import { render } from '../ui/render.js';
import { toast } from '../ui/utils.js';

export function unequip(slot) {
  const hero = getHero();
  if (!hero.equipment[slot]) return;
  hero.backpack.push({ ...hero.equipment[slot], slotType: slot });
  hero.equipment[slot] = slot === 'armor' ? { ...BASIC_ARMOR[0] } : null;
  saveState();
  render();
}

export function equipFromPack(index) {
  const hero = getHero();
  const item = hero.backpack.splice(index, 1)[0];
  if (!item) return;

  const slot = item.slotType === 'shield' ? 'offHand' : item.slotType || 'mainHand';
  if (hero.equipment[slot] && hero.equipment[slot].id !== 'no_armor') {
    hero.backpack.push({ ...hero.equipment[slot], slotType: slot });
  }
  hero.equipment[slot] = item;

  if (slot === 'mainHand' && item.hands === 2 && hero.equipment.offHand) {
    hero.backpack.push({ ...hero.equipment.offHand, slotType: 'offHand' });
    hero.equipment.offHand = null;
  }
  saveState();
  render();
}

export function dropFromPack(index) {
  getHero().backpack.splice(index, 1);
  saveState();
  render();
}

export function buyItem(type, id) {
  const hero = getHero();
  const db =
    type === 'weapon' ? BASIC_WEAPONS : type === 'armor' ? BASIC_ARMOR : BASIC_SHIELDS;
  const item = db.find(entry => entry.id === id);
  if (!item) return;

  if (hero.zenit < item.cost) {
    return toast('Not enough Zenit!', 'danger');
  }
  hero.zenit -= item.cost;
  const slotType = type === 'weapon' ? 'mainHand' : type === 'shield' ? 'offHand' : 'armor';
  hero.backpack.push({ ...item, slotType });
  toast(`Purchased ${item.name} (-${item.cost}z)!`, 'success');
  saveState();
  render();
}

export function setForgeField(field, value, shouldRender = false) {
  getState().forge[field] = value;
  saveState();
  if (shouldRender) render();
}

export function toggleForgeMod(modId) {
  const { forge } = getState();
  if (forge.mods.includes(modId)) {
    forge.mods = forge.mods.filter(id => id !== modId);
  } else {
    forge.mods.push(modId);
  }
  saveState();
  render();
}

export function forgeWeapon() {
  const hero = getHero();
  const { forge } = getState();
  const slotCount = getForgeSlotCount(forge.mods);
  if (slotCount > FORGE_MAX_SLOTS) {
    return toast(`Maximum ${FORGE_MAX_SLOTS} customization slots allowed!`, 'danger');
  }

  const cost = getForgeCost(forge);
  if (hero.zenit < cost) {
    return toast(`Need ${cost}z to forge!`, 'danger');
  }
  hero.zenit -= cost;

  const form1 = buildCustomWeaponForm(
    forge.cat,
    forge.range,
    forge.acc,
    forge.mods,
    forge.element
  );

  const customWeapon = forge.transforming
    ? {
        id: `cw-${Date.now()}`,
        name: forge.name || 'Custom Weapon',
        hands: 2,
        isTransforming: true,
        activeForm: 0,
        forms: [
          form1,
          buildCustomWeaponForm(
            forge.form2Cat,
            forge.form2Range,
            forge.form2Acc,
            forge.form2Mods,
            forge.form2Element
          ),
        ],
      }
    : {
        id: `cw-${Date.now()}`,
        name: forge.name || 'Custom Weapon',
        ...form1,
      };

  if (hero.equipment.mainHand) {
    hero.backpack.push({ ...hero.equipment.mainHand, slotType: 'mainHand' });
  }
  if (hero.equipment.offHand) {
    hero.backpack.push({ ...hero.equipment.offHand, slotType: 'offHand' });
    hero.equipment.offHand = null;
  }

  hero.equipment.mainHand = customWeapon;
  toast(`Forged & equipped ${customWeapon.name} (-${cost}z)!`, 'gold');
  saveState();
  render();
}
