// Sledované parametre vody a ich orientačné hodnoty pre sladkovodné spoločenské akvárium.
//  key    – názov poľa v meraní
//  limit  – najvyššia hodnota, ktorú formulár dovolí zadať
//  ok     – rozsah, v ktorom je hodnota v poriadku
//  warn   – rozsah, v ktorom je hodnota na hranici (mimo neho je zlá)
//  range  – ideálny rozsah vykreslený v grafe (alebo null)
export const parameters = [
  { key: 'temperature', label: 'Teplota', unit: '°C', limit: 40, ok: [22, 28], warn: [18, 30], range: [22, 28] },
  { key: 'ph', label: 'pH', unit: '', limit: 14, ok: [6.5, 7.8], warn: [6.0, 8.5], range: [6.5, 7.8] },
  { key: 'ammonia', label: 'Amoniak', unit: 'mg/l', limit: 10, ok: [0, 0], warn: [0, 0.25], range: null },
  { key: 'nitrite', label: 'Dusitany', unit: 'mg/l', limit: 10, ok: [0, 0], warn: [0, 0.25], range: null },
  { key: 'nitrate', label: 'Dusičnany', unit: 'mg/l', limit: 500, ok: [0, 20], warn: [0, 50], range: [0, 20] },
]

function isInRange(value, [min, max]) {
  return value >= min && value <= max
}

// Vráti názov farby Vuetify: 'success' (v norme), 'warning' (na hranici), 'error' (mimo normy)
export function getParameterStatus(key, value) {
  const parameter = parameters.find((p) => p.key === key)
  if (!parameter) return 'success'
  if (isInRange(value, parameter.ok)) return 'success'
  if (isInRange(value, parameter.warn)) return 'warning'
  return 'error'
}

