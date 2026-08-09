// The storage seam — api.ts's pattern applied to localStorage: the messy
// outside world (missing key, corrupt JSON, storage disabled) goes in, one
// clean string[] comes out. App.tsx never touches localStorage directly.

const STORAGE_KEY = "mirror:recent-searches"
const MAX_RECENT = 5
// Generous for a BattleTag (name + "#" + digits); anything longer is junk
// data, not a searchable tag.
const MAX_TAG_LENGTH = 64

// The one rule for what a valid recent list is. Every read and every write
// funnels through it, so no path into this module can produce a list another
// path considers invalid (the chips rely on uniqueness for their React keys).
function normalize(list: string[]): string[] {
  const cleaned = list
    .map(entry => entry.trim())
    .filter(entry => entry !== "" && entry.length <= MAX_TAG_LENGTH)
  const seen = new Set<string>()
  const deduped: string[] = []
  for (const entry of cleaned) {
    const key = entry.toLowerCase()
    if (seen.has(key)) continue
    seen.add(key)
    deduped.push(entry)
  }
  return deduped.slice(0, MAX_RECENT)
}

// Reads are validated because this boundary has no guarantor: unlike the
// fetch (whose shape response_model vouches for), anything — an older version
// of our own code, a hand-edit in devtools — may have written this key.
export function loadRecentSearches(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw === null) return []
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return normalize(parsed.filter((entry): entry is string => typeof entry === "string"))
  } catch {
    // Corrupt JSON or storage access denied — start fresh rather than crash.
    return []
  }
}

// Record a successful search: read the list as the disk holds it right now,
// put this tag first (its casing wins any duplicate), write it back, return
// it. Re-reading instead of trusting the caller's copy is what makes a Clear
// pressed during an in-flight search stay cleared.
export function recordRecentSearch(battletag: string): string[] {
  const next = normalize([battletag, ...loadRecentSearches()])
  save(next)
  return next
}

// Empty the list, then report what the disk actually holds — if the write
// failed, the old chips come back instead of faking a successful clear.
export function clearRecentSearches(): string[] {
  save([])
  return loadRecentSearches()
}

function save(list: string[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list))
  } catch {
    // Storage full or disabled: the row then shows at most the latest search —
    // losing persistence must never break the search itself.
  }
}
