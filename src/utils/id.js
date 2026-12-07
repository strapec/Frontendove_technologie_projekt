// Ďalšie voľné číselné ID v zozname
export function nextId(items) {
  return items.length === 0 ? 1 : Math.max(...items.map((item) => item.id)) + 1
}
