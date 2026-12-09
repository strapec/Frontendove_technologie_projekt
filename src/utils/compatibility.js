// Čistá logika bez závislosti na Vue: z akvária a jeho obyvateľov vypočíta
// obsadenie a nájde problémy s kompatibilitou druhov.
//
// rows: [{ id, count, species }] (species je objekt z katalógu druhov)

const LITERS_PER_CM = 1.5 // približne 1 cm dospelej ryby na 1,5 l vody
const SMALL_PREY_SIZE_CM = 5 // ryby do tejto veľkosti môžu byť korisťou

// Obsadenie akvária v percentách (počítajú sa len ryby)
export function calculateStocking(aquarium, rows) {
  const totalCm = rows
    .filter((row) => row.species && row.species.category === 'fish')
    .reduce((sum, row) => sum + row.count * row.species.adultSizeCm, 0)

  const percent = Math.round(((totalCm * LITERS_PER_CM) / aquarium.volumeLiters) * 100)

  let status = 'success'
  if (percent > 100) status = 'error'
  else if (percent > 80) status = 'warning'

  return { totalCm, percent, status }
}

// Hľadá druhy, ktoré nemajú spoločný rozsah (teplota alebo pH)
function describeRangeConflict(speciesList, minKey, maxKey, what, unit) {
  const highestMin = speciesList.reduce((a, b) => (b[minKey] > a[minKey] ? b : a))
  const lowestMax = speciesList.reduce((a, b) => (b[maxKey] < a[maxKey] ? b : a))

  if (highestMin[minKey] <= lowestMax[maxKey]) return null
  return (
    `Nezlučiteľné nároky na ${what}: ${highestMin.name} potrebuje aspoň ` +
    `${highestMin[minKey]}${unit}, ale ${lowestMax.name} znesie najviac ${lowestMax[maxKey]}${unit}.`
  )
}

// Vráti pole upozornení { id, level, text }, level je 'error' alebo 'warning'
export function findWarnings(aquarium, rows) {
  const entries = rows.filter((row) => row.species)
  const speciesList = entries.map((row) => row.species)
  const found = []

  if (entries.length === 0) return found

  // 1. Spoločná teplota a pH
  const tempConflict = describeRangeConflict(speciesList, 'minTemp', 'maxTemp', 'teplotu', ' °C')
  if (tempConflict) found.push({ level: 'error', text: tempConflict })

  const phConflict = describeRangeConflict(speciesList, 'minPh', 'maxPh', 'pH', '')
  if (phConflict) found.push({ level: 'error', text: phConflict })

  // 2. Dravce a ich korisť
  for (const predator of speciesList.filter((s) => s.eatsSmallFish)) {
    const prey = speciesList.filter(
      (s) =>
        s.id !== predator.id &&
        ((s.category === 'fish' && s.adultSizeCm <= SMALL_PREY_SIZE_CM) ||
          s.category === 'invertebrate'),
    )
    if (prey.length > 0) {
      found.push({
        level: 'error',
        text: `${predator.name} môže loviť: ${prey.map((s) => s.name).join(', ')}.`,
      })
    }
  }

  // 3. Agresívne druhy s ostatnými rybami
  for (const aggressive of speciesList.filter((s) => s.temperament === 'aggressive')) {
    const otherFish = speciesList.filter((s) => s.id !== aggressive.id && s.category === 'fish')
    if (otherFish.length > 0) {
      found.push({
        level: 'error',
        text: `${aggressive.name} je agresívny druh a nepatrí do spoločného akvária s inými rybami.`,
      })
    }
  }

  // 4. Pravidlá pre jednotlivé druhy
  for (const { species, count } of entries) {
    if (species.schooling && count < species.minGroupSize) {
      found.push({
        level: 'warning',
        text: `${species.name} potrebuje skupinu aspoň ${species.minGroupSize} kusov, máš ${count}.`,
      })
    }
    if (species.temperament === 'semi-aggressive' && !species.schooling && count > 1) {
      found.push({
        level: 'warning',
        text: `Viac kusov druhu ${species.name} sa môže navzájom napádať (teritoriálny druh).`,
      })
    }
    if (aquarium.volumeLiters < species.minTankLiters) {
      found.push({
        level: 'error',
        text: `${species.name} potrebuje akvárium aspoň ${species.minTankLiters} l, máš ${aquarium.volumeLiters} l.`,
      })
    }
  }

  // 5. Preplnenie
  const stocking = calculateStocking(aquarium, rows)
  if (stocking.percent > 100) {
    found.push({ level: 'error', text: `Akvárium je preplnené (${stocking.percent} %).` })
  }

  // Chyby idú navrch, potom varovania
  const errors = found.filter((w) => w.level === 'error')
  const warnings = found.filter((w) => w.level === 'warning')
  return [...errors, ...warnings].map((w, index) => ({ id: index + 1, ...w }))
}
