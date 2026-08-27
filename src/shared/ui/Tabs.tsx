import type { KeyboardEvent } from 'react'
import './ui.css'

export type TabItem = { id: string; label: string }
type TabsProps = { items: TabItem[]; value: string; onChange: (id: string) => void; label: string }

export function Tabs({ items, value, onChange, label }: TabsProps) {
  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
    event.preventDefault()
    const direction = event.key === 'ArrowRight' ? 1 : -1
    const nextIndex = (index + direction + items.length) % items.length
    onChange(items[nextIndex].id)
  }
  return (
    <div aria-label={label} className="ui-tabs" role="tablist">
      {items.map((item, index) => (
        <button aria-selected={value === item.id} className="ui-tabs__tab" key={item.id}
          onClick={() => onChange(item.id)} onKeyDown={(event) => handleKeyDown(event, index)}
          role="tab" tabIndex={value === item.id ? 0 : -1} type="button">{item.label}</button>
      ))}
    </div>
  )
}

