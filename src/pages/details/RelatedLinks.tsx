import { ArrowOutward, ArticleOutlined, Language, MapOutlined, RestaurantMenu, StarOutline } from '@mui/icons-material'

function describe(url:URL) {
  const host = url.hostname.replace(/^www\./, '')
  if (host === 'maps.app.goo.gl' || (['google.com','google.com.tw','goo.gl'].includes(host) && url.pathname.startsWith('/maps'))) {
    return {Icon:MapOutlined, label:'Google 地圖', tone:'map'}
  }
  if (host === 'tripadvisor.com.tw' || host === 'tabelog.com') {
    return {Icon:StarOutline, label:host === 'tabelog.com' ? '食べログ 評價' : 'Tripadvisor 評價', tone:'review'}
  }
  if (url.pathname.startsWith('/menu')) return {Icon:RestaurantMenu, label:'查看菜單', tone:'menu'}
  if (host.endsWith('.pixnet.net') || ['choyce.tw','coolmac.tw','kenjishih.com.tw','mimihan.tw','boo2k.com','carolblogtw.com','slowandtravel.com','bring-you.info'].includes(host)) {
    return {Icon:ArticleOutlined, label:'閱讀遊記', tone:'article'}
  }
  return {Icon:Language, label:host, tone:'site'}
}

export default function RelatedLinks({value}:{value:string}) {
  // Some older records contain multiple URLs separated by fragments of anchor markup.
  const links = value.split(/">.*?<a href="/).flatMap(raw => {
    try {
      const url = new URL(raw)
      return ['https:', 'http:'].includes(url.protocol) ? [url] : []
    } catch {
      return []
    }
  })
  if (!links.length) return null
  return <div className="relatedLinks">
    {links.map((url,i) => {
      const {Icon,label,tone} = describe(url)
      return <a key={i} href={url.href} target="_blank" rel="noopener noreferrer"
        data-tone={tone} title={url.hostname+'（另開分頁）'}>
        <Icon/><span>{label}</span><ArrowOutward aria-label="另開分頁"/>
      </a>
    })}
  </div>
}
