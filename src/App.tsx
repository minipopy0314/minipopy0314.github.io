import { lazy, Suspense, useEffect, useLayoutEffect, useState } from 'react'
import { Link, Route, Routes, useLocation } from 'react-router-dom'
import { DarkModeOutlined, LightModeOutlined, Menu, Close, Telegram, DevicesOutlined } from '@mui/icons-material'
import Home from './pages/home'
import Details from './pages/details'
import Missing from './pages/error'

const Classic = lazy(() => import('./pages/classic'))

const themes = [
  { value: 'system', label: '跟隨系統', Icon: DevicesOutlined },
  { value: 'light', label: '淺色', Icon: LightModeOutlined },
  { value: 'dark', label: '深色', Icon: DarkModeOutlined },
]

export default function App() {
  const { pathname } = useLocation()
  const [theme, setTheme] = useState(() => {
    // The old 'theme' key also stored defaults, so it cannot identify explicit choices.
    const saved = localStorage.getItem('travel-log-theme')
    return saved === 'light' || saved === 'dark' ? saved : 'system'
  })
  const [classic,setClassic] = useState(() => localStorage.getItem('travel-log-layout') === 'classic')
  function switchLayout() {
    localStorage.setItem('travel-log-layout', classic ? 'modern' : 'classic')
    setClassic(!classic)
    setOpen(false)
  }
  const [open, setOpen] = useState(false)
  useLayoutEffect(() => {
    document.documentElement.classList.toggle('classic', classic)
    const system = window.matchMedia('(prefers-color-scheme: dark)')
    const apply = () => {
      const dark = theme === 'system' ? system.matches : theme === 'dark'
      document.documentElement.classList.toggle('dark', dark)
    }
    apply()
    if (theme !== 'system') return
    system.addEventListener('change', apply)
    return () => system.removeEventListener('change', apply)
  }, [theme,classic])
  useEffect(() => {
    setOpen(false)
    window.scrollTo(0, 0)
  }, [pathname,classic])

  if (classic) return <Suspense fallback={<div className="empty">載入中…</div>}>
    <Classic onSwitch={switchLayout}/>
  </Suspense>

  return <>
    <header onKeyDown={e => e.key === 'Escape' && setOpen(false)}>
      <div className="wrap bar">
        <Link to="/" className="brand"><Telegram/> Travel Log</Link>
        <button className="mobile" aria-label="選單" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <Close/> : <Menu/>}
        </button>
        <nav className={open ? 'open' : ''}>
          <Link onClick={() => setOpen(false)} to="/" className={pathname !== '/plans' ? 'active' : ''}>旅程紀錄</Link>
          <Link onClick={() => setOpen(false)} to="/plans" className={pathname === '/plans' ? 'active' : ''}>旅行計畫</Link>
          <button onClick={switchLayout}>切換舊版</button>
        </nav>
        <div className="theme" role="group" aria-label="外觀模式">
          <span aria-hidden="true" style={{transform: `translateX(${themes.findIndex(t => t.value === theme) * 100}%)`}}/>
          {themes.map(({value, label, Icon}) =>
            <button key={value} aria-label={label} title={label} aria-pressed={theme === value}
              onClick={() => {
                setTheme(value)
                localStorage.setItem('travel-log-theme', value)
                setOpen(false)
              }}>
              <Icon/>
            </button>
          )}
        </div>
      </div>
    </header>
    <main>
      <Routes>
        {['/', '/home', '/japan', '/europe', '/plans'].map(path =>
          <Route key={path} path={path} element={<Home key={path}/>}/>)}
        <Route path="/:region/:id" element={<Details key={pathname}/>}/>
        <Route path="*" element={<Missing/>}/>
      </Routes>
    </main>
  </>
}
