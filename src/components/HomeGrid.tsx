import { tools } from '../tools/registry'

export function HomeGrid() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-4xl font-semibold tracking-tight">a little box of tools.</h1>
        <p className="text-slate-500 dark:text-slate-400 mt-2">
          pick one from the left, or browse below — handful of tiny utilities I keep reaching for.
        </p>
      </div>
      <div>
        <h2 className="text-sm uppercase tracking-wider text-slate-400 mb-3">all tools</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {tools.map((t) => (
            <a
              key={t.id}
              href={`#/t/${t.id}`}
              className="group block rounded-lg border border-slate-200 dark:border-slate-800 p-4 hover:border-indigo-400 dark:hover:border-indigo-500 hover:shadow-sm transition-all"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="w-10 h-10 rounded-md bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-300 font-mono text-sm">
                  {t.id.slice(0, 2)}
                </div>
                <div className="text-[10px] uppercase tracking-wider text-slate-400">
                  {t.category}
                </div>
              </div>
              <div className="font-semibold tracking-tight group-hover:text-indigo-600 dark:group-hover:text-indigo-400">
                {t.name}
              </div>
              <div className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                {t.description}
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  )
}
