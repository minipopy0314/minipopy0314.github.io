import { useEffect, useRef, useState } from 'react'
import { Link, useLocation, useSearchParams } from 'react-router-dom'
import { CalendarTodayOutlined, ChevronRight, LocationOn, Search, SwapVert, Close, ExpandLess } from '@mui/icons-material'
import trips from './trips.json'
import plans from './plans.json'

const regions = ['全部','日本','歐洲']

export default function Home() {
  const { pathname } = useLocation()
  const planning = pathname === '/plans'
  const [params, setParams] = useSearchParams()
  const initial = pathname === '/japan' ? '日本' : pathname === '/europe' ? '歐洲' : '全部'
  const region = params.get('region') || initial
  const query = params.get('q') || ''
  const oldest = params.get('sort') === 'asc'
  const [searching, setSearching] = useState(!!query)
  const input = useRef<HTMLInputElement>(null)
  const heading = planning ? '旅行計畫' : '旅行日誌'
  useEffect(() => { document.title = heading + ' | Travel Log' }, [heading])

  function filter(key: string, value: string) {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value)
    else next.delete(key)
    setParams(next, { replace: true })
  }

  const list = trips.filter(t => (region === '全部' || region === t.country) &&
    [t.title, t.places, t.landmark, t.date, t.country].join(' ').includes(query.trim()))
    .sort((a,b) => a.date.localeCompare(b.date) * (oldest ? 1 : -1))

  return <>
    <section className="hero">
      <div className="wrap">
        <h1>{heading}</h1>
        <svg viewBox="0 0 210 24" aria-hidden="true">
          <path fill="#f57231" d="M2 20Q45 -2 146 3L94 12Q155 5 209 10Q114 10 67 18L91 9Q49 12 7 24Z"/>
        </svg>
        {planning ? '想去的地方與待整理的旅程' : trips[0].date.slice(0,4) + ' — ' + listYear() + '　·　' + trips.length + ' 趟旅程'}
      </div>
    </section>
    <div className="wrap">
      {planning ? ['待整理', '計畫中'].map((group,i) =>
        <section key={group} className="plans">
          <h2>{group}</h2>
          {plans.filter(p => Boolean(p.date) === !i).map(p =>
            <p key={p.title}><b>{p.date || p.country}</b>{p.title}</p>)}
        </section>) : <>
        <div className={'filters' + (searching ? ' searching' : '')}>
          <div className="regions" role="group" aria-label="旅程地區">
            <span aria-hidden="true" style={{transform:'translateX('+Math.max(0,regions.indexOf(region))*100+'%)'}}/>
            {regions.map(r =>
            <button key={r} aria-pressed={region === r} onClick={() => filter('region',r)}>{r}</button>)}
          </div>
          <button className="mobile" aria-label={searching ? '收起搜尋' : '搜尋目的地'} aria-expanded={searching} onClick={() => {
            setSearching(!searching)
            if (!searching) requestAnimationFrame(() => input.current?.focus())
            else filter('q','')
          }}>{searching ? <ExpandLess/> : <Search/>}</button>
          <div className="searchBox" onClick={() => input.current?.focus()}>
            <Search/>
            <input type="search" ref={input} aria-label="搜尋目的地" placeholder="搜尋城市、景點或年份"
              value={query} onChange={e => filter('q',e.target.value)}/>
            {query && <button className="clearQuery" aria-label="清除搜尋" onClick={() => {
              filter('q','')
              input.current?.focus()
            }}><Close/></button>}
          </div>
          <button className="sort" data-ascending={oldest} aria-label={oldest ? '切換為最新優先' : '切換為最早優先'}
            onClick={() => filter('sort',oldest ? '' : 'asc')}>
            <SwapVert/><span>{oldest ? '最早優先' : '最新優先'}</span>
          </button>
        </div>
        {Array.from(new Set(list.map(t => t.date.slice(0,4)))).map(year => {
          const entries = list.filter(t => t.date.startsWith(year))
          return <section key={year} className="year">
            <h2>{year}<span>{entries.length} 趟旅程</span></h2>
            <div className="cards">
              {entries.map(t => <Link className="trip" key={t.url} to={t.url}>
                <img src={'./'+t.photo+'.webp'} loading="lazy" alt={t.landmark}/>
                <span className="stamp"><CalendarTodayOutlined/>{Number(t.date.slice(5))} 月</span>
                <div className="caption">
                  <h3>{t.title}<ChevronRight/></h3>
                  <span className="places"><LocationOn/>{t.places}</span>
                </div>
              </Link>)}
            </div>
          </section>
        })}
        {!list.length && <div className="empty">找不到符合的旅程
          <button onClick={() => setParams({region:'全部'})}>清除篩選</button>
        </div>}
      </>}
    </div>
  </>
}

function listYear() {
  return Math.max(...trips.map(t => Number(t.date.slice(0,4))))
}
