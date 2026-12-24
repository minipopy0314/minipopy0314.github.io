import { useRef } from 'react'
import { ChevronLeft, ChevronRight } from '@mui/icons-material'

interface Props {
  days: {date: string}[]
  active: number
  onChange: (day: number) => void
}

export default function DayTabs({ days, active, onChange }: Props) {
  const list = useRef<HTMLDivElement>(null)
  function select(index: number, focus = false) {
    const strip = list.current
    const tab = strip?.children[index] as HTMLButtonElement
    if (!strip || !tab) return
    if (focus) tab.focus({preventScroll:true})
    strip.scrollLeft = tab.offsetLeft - (strip.clientWidth - tab.offsetWidth) / 2
    if (index !== active) onChange(index)
  }

  return <div className="dayNav">
    <div className="dayHeading">
      <strong>每日行程</strong>
      <button aria-label="前一天" disabled={!active} onClick={() => select(active-1)}><ChevronLeft/></button>
      <button aria-label="後一天" disabled={active === days.length-1} onClick={() => select(active+1)}><ChevronRight/></button>
    </div>
    <div role="tablist" aria-label="每日行程" ref={list}>
      {days.map(({date},i) => <button key={i} id={'tab'+i} role="tab"
        aria-selected={i===active} aria-controls={'day'+i} tabIndex={i===active ? 0 : -1}
        onClick={() => select(i)}
        onKeyDown={e => {
          const keys: Record<string,number> = {
            ArrowRight:(i+1)%days.length, ArrowLeft:(i+days.length-1)%days.length,
            Home:0, End:days.length-1,
          }
          if (Object.hasOwnProperty.call(keys,e.key)) {
            e.preventDefault()
            select(keys[e.key],true)
          }
        }}>
        <strong>Day {i+1}</strong><span>{date}</span>
      </button>)}
    </div>
  </div>
}
