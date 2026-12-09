export const characters = {
  rama: {
    id: 'rama',
    name: 'रामः',
    iast: 'rāmaḥ',
    gender: 'm',
    avatar: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="32" fill="#0284C7"/><path d="M18 46 Q32 18 46 46" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M26 32 L32 28 L38 32" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`
  },
  sita: {
    id: 'sita',
    name: 'सीता',
    iast: 'sītā',
    gender: 'f',
    avatar: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="32" fill="#9F1239"/><path d="M32 18 Q24 28 32 42 Q40 28 32 18" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="32" cy="30" r="4" fill="#fff"/></svg>`
  },
  deva: {
    id: 'deva',
    name: 'देवः',
    iast: 'devaḥ',
    gender: 'm',
    avatar: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="32" fill="#0284C7"/><path d="M18 30 Q32 12 46 30 M26 38 Q32 48 38 38" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/></svg>`
  }
};

export function genderClass(g) {
  return g === 'm' ? 'm' : g === 'f' ? 'f' : 'n';
}
