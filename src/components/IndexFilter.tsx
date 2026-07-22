'use client'
import { useState } from 'react'
import type { IndexItem } from '../content/v2'

const CATEGORIES = ['All', 'AI & automation', 'Product', 'Music', 'Other'] as const

export default function IndexFilter({ items }: { items: IndexItem[] }) {
  const [filter, setFilter] = useState<(typeof CATEGORIES)[number]>('All')
  const visible = filter === 'All' ? items : items.filter((item) => item.category === filter)

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {CATEGORIES.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => setFilter(category)}
            aria-pressed={filter === category}
            className="rounded-full border px-4 py-1.5 text-xs font-bold uppercase tracking-wider transition-colors"
            style={
              filter === category
                ? { borderColor: '#FF9E2C', color: '#FF9E2C' }
                : { borderColor: 'rgba(227,232,236,0.2)', color: 'rgba(227,232,236,0.6)' }
            }
          >
            {category}
          </button>
        ))}
      </div>
      <div className="mt-6 divide-y divide-mist/10">
        {visible.map((item) => (
          <div key={item.name} className="flex items-center justify-between py-3 text-sm">
            <span className="font-medium text-mist">{item.name}</span>
            <span className="font-mono text-xs uppercase tracking-widest text-mist/40">
              {item.category}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
