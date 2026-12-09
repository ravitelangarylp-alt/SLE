const KEY_XP = 'ssv2_xp';
const KEY_STREAK = 'ssv2_streak';
const KEY_DONE = 'ssv2_done';
const KEY_PROFILE = 'ssv2_profile';
const KEY_LAST = 'ssv2_last';

function today() { return new Date().toDateString(); }
function yesterday() { return new Date(Date.now() - 86400000).toDateString(); }

export function getXP() { return Number(localStorage.getItem(KEY_XP)) || 0; }
export function addXP(n) { const x = getXP() + Number(n); localStorage.setItem(KEY_XP, String(x)); return x; }
export function getStreak() { return Number(localStorage.getItem(KEY_STREAK)) || 0; }

export function isLevelCompleted(id) {
  const raw = localStorage.getItem(KEY_DONE);
  return raw ? raw.split(',').includes(id) : false;
}

export function markLevelCompleted(id) {
  let done = [];
  const raw = localStorage.getItem(KEY_DONE);
  if (raw) done = raw.split(',').filter(Boolean);
  if (!done.includes(id)) { done.push(id); localStorage.setItem(KEY_DONE, done.join(',')); }
  let streak = getStreak();
  const last = localStorage.getItem(KEY_LAST);
  const cur = today();
  if (last !== cur) {
    streak = last ? (last === yesterday() ? streak + 1 : 1) : 1;
    localStorage.setItem(KEY_LAST, cur);
    localStorage.setItem(KEY_STREAK, String(streak));
  }
  return streak;
}

export function getProfile() {
  const p = localStorage.getItem(KEY_PROFILE);
  return p ? JSON.parse(p) : null;
}
export function setProfile(p) { localStorage.setItem(KEY_PROFILE, JSON.stringify(p)); }
export function hasProfile() { return getProfile() !== null; }
