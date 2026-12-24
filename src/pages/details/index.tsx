import { type ComponentType, useEffect, useRef, useState } from 'react'
import Drawer from '@mui/material/Drawer'
import useMediaQuery from '@mui/material/useMediaQuery'
import { Link, useLocation, useParams } from 'react-router-dom'
import { ArrowBack, ArrowUpward, ExpandMore, Flight, FlightTakeoff, FlightLand, LuggageOutlined, PhoneOutlined, Hotel, LocationOnOutlined, CalendarMonthOutlined } from '@mui/icons-material'
import trips from '../home/trips.json'
import RelatedLinks from './RelatedLinks'
import DayTabs from './DayTabs'
import Expenses from "./Expenses"
import TripMap from './TripMap'
import { category, stops } from './places'
import Missing from '../error'

export interface RecordData {
  title: string
  location: string
  date: string
  flight: Array<{company:string, airplane:string, takeoff:string, land:string, airport:string, amount:number, luggage:string}>
  lodging: Array<{name:string, address:string, tel:string, google_map:string, amount:string,
    room:Array<{day:string, room_type:string, user:string}>}>
  cost: {list?:string[]}
  journey: Array<{date:string, title:string, log:Array<{time:string,title:string,detail:string,url?:string}>}>
}

const records = import.meta.glob<RecordData>('../records/*.tsx', { import: 'default' })

function FlightStop({text}:{text:string}) {
  const match = text.match(/^(.+?)\s*(\d{1,2}月.*)$/)
  if (!match) return <span>{text}</span>
  return <span><strong>{match[1]}</strong> <span className="flightTime">{match[2]}</span></span>
}

export default function Details({classic: Classic}:{classic?:ComponentType<{data:RecordData}>}) {
  const { pathname } = useLocation()
  const { id } = useParams()
  const trip = trips.find(t => t.url === pathname)
  const load = trip && records['../records/'+id+'.tsx']
  const [data,setData] = useState<RecordData>()
  const mobile = useMediaQuery('(max-width: 820px)')
  const reduceMotion = useMediaQuery('(prefers-reduced-motion: reduce)')
  const reader = useRef<HTMLElement>(null)
  const [showTop,setShowTop] = useState(false)
  useEffect(() => {
    const article = reader.current
    if (!article) return
    const target = mobile ? window : article
    const update = () => setShowTop((mobile ? window.scrollY : article.scrollTop) > 160)
    update()
    target.addEventListener('scroll',update,{passive:true})
    return () => target.removeEventListener('scroll',update)
  }, [mobile,data,Classic])
  const [mapOpen,setMapOpen] = useState(false)
  useEffect(() => {
    if (!mobile) setMapOpen(false)
  }, [mobile])
  const [active,setActive] = useState(0)
  const panelStart = useRef<HTMLDivElement>(null)
  const [selection,setSelection] = useState<{name:string,index:number}>()
  const [failed,setFailed] = useState(false)
  useEffect(() => {
    if (load) load().then(setData).catch(() => setFailed(true))
    document.title = (trip?.title ?? '找不到旅程') + ' | Travel Log'
  },[load,trip])

  if (!load) return <Missing/>
  if (failed) return <div className="empty"><button onClick={() => location.reload()}>載入失敗，重新整理</button></div>
  if (!data) return <div className="empty">載入中…</div>
  if (Classic) return <Classic data={data}/>
  const days = data.journey
  const mapId = (trip as {mapId?:string}).mapId
  const current = selection?.name || trip.landmark
  const country = id.endsWith('italy') ? '義大利' : trip.country
  const map = <TripMap
    onClose={mobile ? () => setMapOpen(false) : undefined}
    place={current} country={country} mapId={mapId}/>
  return <div className="spread"><article ref={reader}>
    <div className="tripHeader" style={{backgroundImage:'linear-gradient(90deg,#071e36ec,#071e3670),url(./'+trip.photo+'.webp)'}}>
    <Link to="/" className="back"><ArrowBack/>旅程紀錄</Link>
    <h1>{data.title}</h1>
    <p><CalendarMonthOutlined/>{data.date}</p>
    <p><LocationOnOutlined/>{data.location}</p>
    {mobile && <button className="showMap" aria-haspopup="dialog" onClick={() => setMapOpen(true)}>
      <LocationOnOutlined/>查看地圖
    </button>}
    </div>
    <div className="itinerary">
    {data.flight.length > 0 && <details className="bookings" open={!days.length}>
      <summary><Flight/>機票 · {data.flight.length} 個航段<ExpandMore/></summary>
      <div className="bookingGrid">
        {data.flight.map((f,i) => <section className="booking" key={i}>
          <h3>{f.airplane && <span>{f.airplane}</span>}{f.company}</h3>
          <p><FlightTakeoff titleAccess="起飛"/><FlightStop text={f.takeoff}/></p>
          <p><FlightLand titleAccess="抵達"/><FlightStop text={f.land}/></p>
          {f.airport && <p><LocationOnOutlined titleAccess="出境機場"/>{f.airport}</p>}
          {(f.luggage || f.amount > 0) && <footer>
            {f.luggage && <p><LuggageOutlined/>托運 {f.luggage}</p>}
            {f.amount > 0 && <b>NT$ {Number(f.amount).toLocaleString('zh-TW')}</b>}
          </footer>}
        </section>)}
      </div>
    </details>}
    {data.lodging.length > 0 && <details className="bookings">
      <summary><Hotel/>住宿 · {data.lodging.length} 間<ExpandMore/></summary>
      <div className="bookingGrid">
        {data.lodging.map((hotel,i) => <section className="booking" key={i}>
          <h3>{hotel.name}</h3>
          {hotel.address && <p><LocationOnOutlined/>{hotel.address}</p>}
          {hotel.tel && <p><PhoneOutlined/>{hotel.tel}</p>}
          {hotel.room.map((r,j) => <div className="room" key={j}>
            <span>房間 {j+1}</span>
            <div>{[r.room_type, r.user && r.user+'\u00a0人', /^\d+$/.test(r.day) ? r.day+'\u00a0晚' : r.day].filter(Boolean).join(' · ')}</div>
          </div>)}
          {(hotel.google_map || hotel.amount) && <footer>
            {hotel.google_map && <a href={hotel.google_map}>住宿連結</a>}
            {hotel.amount && <b>{hotel.amount}</b>}
          </footer>}
        </section>)}
      </div>
    </details>}
    {!!data.cost.list?.length && <Expenses items={data.cost.list}/>}
    {!!days.length && <>
      <div ref={panelStart}/>
      <DayTabs days={days} active={active} onChange={i => {
        panelStart.current?.scrollIntoView({block:'start'})
        setActive(i)
        setSelection(undefined)
      }}/>
    </>}
    {days.map((day,i) => <section className="day" key={i} id={'day'+i} hidden={i!==active}
      role="tabpanel" aria-labelledby={'tab'+i} tabIndex={0}>
      {i===active && <>
      <h2>{day.title}</h2>
      {day.log?.map((item,j) => {
        const {Icon,label,color} = category(item.title)
        const names = stops(item.title)
        return <div className={'event'+(names.includes(current) ? ' selected' : '')} key={j}>
        <span className="pin" title={label} style={{backgroundColor:color}}><Icon/></span>
        {item.time && <time>{item.time}</time>}
        <strong>{item.title}</strong>
        {!mapId && names.map((name,k) => <button key={k} className="locate" aria-label={'查看地圖 '+name}
          aria-pressed={current===name && (!selection || selection.index===j)} aria-haspopup={mobile ? "dialog" : undefined} onClick={() => {
            setSelection({name,index:j})
            if (mobile) setMapOpen(true)
          }}><LocationOnOutlined/>{names.length > 1 ? name : '地圖'}</button>)}
        {item.detail && <p>{item.detail}</p>}
        {item.url && <RelatedLinks value={item.url}/>}
      </div>})}
      </>}
    </section>)}
    </div>
  </article>
  {showTop && !mapOpen && <button className="scrollTop" title="回到最上方" aria-label="回到最上方"
    onClick={() => {
      const target = mobile ? window : reader.current
      target?.scrollTo({top:0,behavior:reduceMotion ? 'auto' : 'smooth'})
    }}>
    <ArrowUpward/>
  </button>}
  {mobile ? <Drawer anchor="right" open={mapOpen} onClose={() => setMapOpen(false)}
    transitionDuration={reduceMotion ? 0 : undefined}
    PaperProps={{role:'dialog','aria-modal':true,'aria-label':'旅程地圖',className:'mapDrawer'}}>
    {map}
  </Drawer> : map}
  </div>
}
