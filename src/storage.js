const STORAGE_KEY = 'todoAppState';

export function saveState(state) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export function loadState() {
  const savedJson = localStorage.getItem(STORAGE_KEY);
  return savedJson ? JSON.parse(savedJson) : null;
}
