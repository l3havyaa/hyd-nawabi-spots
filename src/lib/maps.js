export function mapsLink(spot) {
  const query = encodeURIComponent(`${spot.name}, ${spot.area}, Hyderabad`)
  return `https://www.google.com/maps/search/?api=1&query=${query}`
}
