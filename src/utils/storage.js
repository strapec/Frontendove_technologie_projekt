// Ukladanie dát do localStorage prehliadača (bez backendu).
// Všetky kľúče majú predponu, aby sa nemiešali s inými aplikáciami.
const PREFIX = 'aqualog:'

// Načíta pole z localStorage. Ak tam nie je, alebo je poškodené, vráti predvolenú hodnotu.
export function loadFromStorage(name, fallback) {
  try {
    const raw = localStorage.getItem(PREFIX + name)
    if (raw === null) return fallback
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : fallback
  } catch {
    return fallback
  }
}

export function saveToStorage(name, value) {
  try {
    localStorage.setItem(PREFIX + name, JSON.stringify(value))
  } catch {
    // úložisko je plné alebo zakázané, aplikácia funguje ďalej bez ukladania
  }
}

// Zmaže všetky uložené dáta aplikácie (po obnove sa vrátia ukážkové dáta)
export function clearStoredData() {
  try {
    Object.keys(localStorage)
      .filter((key) => key.startsWith(PREFIX))
      .forEach((key) => localStorage.removeItem(key))
  } catch {
    // úložisko nie je dostupné
  }
}
