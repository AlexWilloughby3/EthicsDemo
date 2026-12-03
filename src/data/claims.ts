import { useSyncExternalStore } from 'react'

/**
 * Reader claims: anyone with a verified account can say "I understand this result", like a
 * like button. The site is static, so your own claims live in this browser's localStorage and
 * are added on top of the synthetic `readers` count from the paper file.
 */
const KEY = 'readerClaims'
const EVENT = 'reader-claims-changed'

function load(): Set<string> {
  try {
    return new Set(JSON.parse(localStorage.getItem(KEY) ?? '[]') as string[])
  } catch {
    return new Set()
  }
}

let claims = load()

function subscribe(cb: () => void) {
  window.addEventListener(EVENT, cb)
  return () => window.removeEventListener(EVENT, cb)
}

export const claimKey = (paperId: string, resultName: string) => `${paperId}::${resultName}`

export function toggleClaim(key: string) {
  const next = new Set(claims)
  if (next.has(key)) next.delete(key)
  else next.add(key)
  claims = next
  try {
    localStorage.setItem(KEY, JSON.stringify([...next]))
  } catch {
    // storage unavailable: the claim still shows for this page view
  }
  window.dispatchEvent(new Event(EVENT))
}

/** The set of result keys this browser has claimed. */
export function useClaims(): Set<string> {
  return useSyncExternalStore(subscribe, () => claims)
}
