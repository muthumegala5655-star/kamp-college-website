export function getStorage(key, fallback = null) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (e) {
    return fallback;
  }
}

export function setStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    window.dispatchEvent(new CustomEvent('storage-updated', { detail: { key } }));
  } catch (e) {}
}

export function useStorageKey(key, initial) {
  // simple hook-like helper for components that prefer to read once
  let value = getStorage(key, initial);
  if (value === null && initial !== undefined) {
    setStorage(key, initial);
    value = initial;
  }
  return [value, (v) => setStorage(key, v)];
}
