import { categories, toolsByCategory } from '../tools/registry'

export function Sidebar({ activeId }: { activeId: string | null }) {
  return (
    <aside className="w-64 shrink-0 border-r border-slate-200 dark:border-slate-800 p-4 flex flex-col gap-6 overflow-y-auto">
      <a
        href="#/"
        className="text-lg font-semibold tracking-tight hover:text-indigo-600 dark:hover:text-indigo-400"
      >
        tools.tomg.cool
      </a>
      {categories.map((cat) => {
        const items = toolsByCategory(cat)
        if (items.length === 0) return null
        return (
          <div key={cat}>
            <div className="text-[10px] uppercase tracking-wider text-slate-400 mb-2 border-b border-dashed border-slate-200 dark:border-slate-800 pb-1">
              {cat}
            </div>
            <ul className="flex flex-col gap-0.5">
              {items.map((t) => {
                const active = t.id === activeId
                return (
                  <li key={t.id}>
                    <a
                      href={`#/t/${t.id}`}
                      className={`flex items-center gap-2 px-2 py-1 rounded text-sm transition-colors ${
                        active
                          ? 'bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300'
                          : 'hover:bg-slate-100 dark:hover:bg-slate-800/50 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      <span
                        className={
                          active
                            ? 'text-indigo-500'
                            : 'text-slate-400'
                        }
                      >
                        •
                      </span>
                      {t.name}
                    </a>
                  </li>
                )
              })}
            </ul>
          </div>
        )
      })}
    </aside>
  )
}
