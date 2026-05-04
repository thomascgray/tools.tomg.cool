import { lazy, type ComponentType, type LazyExoticComponent } from 'react'

export type ToolCategory = 'Text' | 'Color' | 'Converters' | 'PDF' | 'Images'

export interface Tool {
  id: string
  name: string
  category: ToolCategory
  description: string
  component: LazyExoticComponent<ComponentType>
}

export const categories: ToolCategory[] = [
  'Text',
  'Color',
  'Converters',
  'PDF',
  'Images',
]

export const tools: Tool[] = [
  {
    id: 'json-formatter',
    name: 'JSON formatter',
    category: 'Text',
    description: 'prettify, minify, validate',
    component: lazy(() => import('./json-formatter/JsonFormatter')),
  },
]

export function getTool(id: string): Tool | undefined {
  return tools.find((t) => t.id === id)
}

export function toolsByCategory(category: ToolCategory): Tool[] {
  return tools.filter((t) => t.category === category)
}
