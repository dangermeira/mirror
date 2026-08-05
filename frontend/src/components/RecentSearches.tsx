// Chips for the recent successful searches. The child is display-only: it
// reports which BattleTag was chosen (or that Clear was pressed) and never
// knows what the parent does about it — data flows down, events flow up.
export function RecentSearches({
  searches,
  onSelect,
  onClear,
}: {
  searches: string[]
  onSelect: (battletag: string) => void
  onClear: () => void
}) {
  return (
    <div className="mt-4 flex flex-wrap items-center gap-2">
      <ul aria-label="Recent searches" className="flex flex-wrap items-center gap-2">
        {searches.map(battletag => (
          <li key={battletag}>
            <button
              type="button"
              onClick={() => onSelect(battletag)}
              className="rounded-md border border-slate-800 bg-slate-900 px-3 py-2 text-sm text-slate-400 transition-colors hover:bg-slate-800 hover:text-slate-100 focus:outline-hidden focus:ring-2 focus:ring-orange-500"
            >
              {battletag}
            </button>
          </li>
        ))}
      </ul>
      <button
        type="button"
        onClick={onClear}
        className="rounded-md px-2 py-1 text-xs text-slate-400 transition-colors hover:text-slate-100 focus:outline-hidden focus:ring-2 focus:ring-orange-500"
      >
        Clear
      </button>
    </div>
  )
}
