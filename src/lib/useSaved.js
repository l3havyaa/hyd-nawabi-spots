import { useEffect, useState } from 'react'

const KEY = 'nawabi-spots:saved'

function load() {
  try {
    const raw = localStorage.getItem(KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

// Saved spot ids, kept in this browser.
export default function useSaved() {
  const [saved, setSaved] = useState(load)

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(saved))
    } catch {
      // storage unavailable: saving just lasts for this visit
    }
  }, [saved])

  const isSaved = (id) => saved.includes(id)
  const toggle = (id) =>
    setSaved((list) => (list.includes(id) ? list.filter((x) => x !== id) : [...list, id]))

  return { saved, isSaved, toggle }
}
