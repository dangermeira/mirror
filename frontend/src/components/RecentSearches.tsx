// Chips for the recent successful searches. The child is display-only: it
// reports which BattleTag was chosen (or that Clear was pressed) and never
// knows what the parent does about it — data flows down, events flow up.
export function RecentSearches({
  searches,
  searching,
  onSelect,
  onClear,
}: {
  searches: string[]
  searching: boolean
  onSelect: (battletag: string) => void
  onClear: () => void
}) {
  // The empty case is this component's own contract — no caller can render
  // an orphan Clear button beside zero chips.
  if (searches.length === 0) return null

  return (
    <div className="mt-4 flex flex-wrap items-center gap-2">
      {/* role="list" is explicit because Tailwind's reset strips list-style,
          which makes some screen readers drop the list role — and with it,
          this label. */}
      <ul role="list" aria-label="Recent searches" className="flex flex-wrap items-center gap-2">
        {searches.map(battletag => (
          <li key={battletag}>
            <button
              type="button"
              aria-disabled={searching}
              onClick={() => onSelect(battletag)}
              className="h-10 rounded-md border border-slate-800 bg-slate-900 px-5 text-sm font-medium text-slate-400 transition-colors hover:bg-slate-800 hover:text-slate-100 aria-disabled:opacity-50 focus:outline-hidden focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 focus:ring-offset-slate-950"
            >
              {battletag}
            </button>
          </li>
        ))}
      </ul>
      <button
        type="button"
        aria-label="Clear recent searches"
        onClick={onClear}
        className="h-10 rounded-md px-5 text-sm font-medium text-slate-400 transition-colors hover:text-slate-100 focus:outline-hidden focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 focus:ring-offset-slate-950"
      >
        Clear
      </button>
    </div>
  )
}
