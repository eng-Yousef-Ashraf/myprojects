// localStorage can throw (private mode, blocked storage), so wrap it.
export function readSetting(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function saveSetting(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Not saving a preference is fine.
  }
}
