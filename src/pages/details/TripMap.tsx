import { Close, OpenInNew, MapOutlined } from '@mui/icons-material'

interface Props {
  place: string
  country: string
  mapId?: string
  onClose?: () => void
}

function query(place:string,country:string) {
  return place + (country === '日本' ? ', 日本' : country === '義大利' ? ', 義大利' : '')
}

export default function TripMap(props:Props) {
  const {place,country,mapId} = props
  const q = encodeURIComponent(query(place,country))
  const mid = encodeURIComponent(mapId || '')
  const src = mapId ? 'https://www.google.com/maps/d/embed?mid='+mid :
    'https://maps.google.com/maps?output=embed&hl=zh-TW&q='+q
  return <aside className="mapPane" id="map">
    {props.onClose ? <button className="closeMap" aria-label="關閉地圖" onClick={props.onClose}><Close/></button> :
    <div className="mapTitle">
      <MapOutlined/><strong>{mapId ? '全程景點' : place}</strong>
      <a target="_blank" rel="noreferrer" href={mapId ? 'https://www.google.com/maps/d/viewer?mid='+mid :
        'https://www.google.com/maps/search/?api=1&query='+q}>Google Maps <OpenInNew/></a>
    </div>}
    <iframe title="旅程地圖" src={src} allowFullScreen referrerPolicy="strict-origin-when-cross-origin"/>
  </aside>
}
