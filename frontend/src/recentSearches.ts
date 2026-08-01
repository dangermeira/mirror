// The storage seam — api.ts's pattern applied to localStorage: the messy
// outside world (missing key, corrupt JSON, storage disabled) goes in, one
// clean string[] comes out. App.tsx never touches localStorage directly.

const STORAGE_KEY = "mirror:recent-searches"
const MAX_RECENT = 5

// Reads are validated because this boundary has no guarantor: unlike the
// fetch (whose shape response_model vouches for), anything — an older version
// of our own code, a hand-edit in devtools — may have written this key.
export function loadRecentSearches(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw === null) return []
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed
      .filter((entry): entry is string => typeof entry === "string" && entry.trim() !== "")
      .slice(0, MAX_RECENT)
  } catch {
    // Corrupt JSON or storage access denied — start fresh rather than crash.
    return []
  }
}

// Pure: newest first, no case-duplicates (the new casing wins), capped.
export function addRecentSearch(list: string[], battletag: string): string[] {
  const withoutDuplicate = list.filter(
    entry => entry.toLowerCase() !== battletag.toLowerCase(),
  )
  return [battletag, ...withoutDuplicate].slice(0, MAX_RECENT)
}

export function saveRecentSearches(list: string[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list))
  } catch {
    // Storage full or disabled (e.g. private mode): the feature degrades to
    // session-only — losing persistence must never break the search itself.
  }
}
