import { useMemo, useState } from 'react'
import { toast } from 'sonner'

type Result =
  | { kind: 'empty' }
  | { kind: 'ok'; output: string }
  | { kind: 'err'; message: string }

function format(input: string): Result {
  if (!input.trim()) return { kind: 'empty' }
  try {
    return { kind: 'ok', output: JSON.stringify(JSON.parse(input), null, 2) }
  } catch (e) {
    return { kind: 'err', message: e instanceof Error ? e.message : String(e) }
  }
}

export default function JsonFormatter() {
  const [input, setInput] = useState('')
  const result = useMemo(() => format(input), [input])

  const paneClass =
    'w-full min-h-[70vh] rounded-md border p-3 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500'

  async function handleCopy() {
    if (result.kind !== 'ok') return
    try {
      await navigator.clipboard.writeText(result.output)
      toast.success('Copied to clipboard')
    } catch {
      toast.error('Failed to copy')
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight">JSON formatter</h1>
        <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
          paste JSON on the left — formatted output appears on the right.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="paste JSON here…"
          spellCheck={false}
          className={`${paneClass} resize-none border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900`}
        />
        {result.kind === 'err' ? (
          <pre
            className={`${paneClass} border-red-300 dark:border-red-900 bg-red-50 dark:bg-red-950/40 text-red-700 dark:text-red-400 whitespace-pre-wrap overflow-auto`}
          >
            {result.message}
          </pre>
        ) : (
          <div className="relative">
            <textarea
              value={result.kind === 'ok' ? result.output : ''}
              readOnly
              placeholder="formatted JSON will appear here…"
              spellCheck={false}
              className={`${paneClass} resize-none border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/50`}
            />
            {result.kind === 'ok' && (
              <button
                type="button"
                onClick={handleCopy}
                className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-300 dark:border-slate-700 shadow-sm hover:bg-slate-50 dark:hover:bg-slate-700 hover:border-slate-400 dark:hover:border-slate-600 transition-colors"
                aria-label="Copy formatted JSON"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                  <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                </svg>
                Copy
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
