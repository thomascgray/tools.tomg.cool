import { Suspense } from 'react'
import { Toaster } from 'sonner'
import { useHashRoute } from './router'
import { Sidebar } from './components/Sidebar'
import { HomeGrid } from './components/HomeGrid'
import { getTool } from './tools/registry'

export default function App() {
  const path = useHashRoute()
  const toolMatch = path.match(/^\/t\/([^/]+)/)
  const tool = toolMatch ? getTool(toolMatch[1]) : null
  const ToolComponent = tool?.component

  return (
    <div className="flex h-svh bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      <Toaster theme="system" richColors />
      <Sidebar activeId={tool?.id ?? null} />
      <main className="flex-1 overflow-y-auto">
        <div className="max-w-7xl mx-auto p-8">
          <div className="text-sm text-slate-500 mb-6">
            <a href="#/" className="hover:text-slate-700 dark:hover:text-slate-300">
              home
            </a>
            {tool && <> / {tool.name}</>}
          </div>
          {ToolComponent ? (
            <Suspense fallback={<div className="text-slate-400">loading…</div>}>
              <ToolComponent />
            </Suspense>
          ) : (
            <HomeGrid />
          )}
        </div>
      </main>
    </div>
  )
}
