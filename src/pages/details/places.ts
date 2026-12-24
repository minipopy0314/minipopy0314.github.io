import { CameraAltOutlined, DirectionsRailway, FlightTakeoff, Hotel, Restaurant, ShoppingBagOutlined, TempleBuddhist, ParkOutlined } from '@mui/icons-material'

export function category(title: string) {
  if (/空港|機場|航班|賦歸|出發/.test(title)) return {Icon:FlightTakeoff,label:'航班',color:'#386da6'}
  if (/^宿 |飯店|酒店|旅館|hotel|hostel|check|退房/i.test(title)) return {Icon:Hotel,label:'住宿',color:'#8458aa'}
  if (/早餐|午餐|晚餐|早飯|夜食|咖啡|拉麵|餐廳/.test(title)) return {Icon:Restaurant,label:'餐飲',color:'#bf5627'}
  if (/車站|駅|碼頭|纜車|搭乘|巴士|車程|移動/.test(title)) return {Icon:DirectionsRailway,label:'交通',color:'#3475b2'}
  if (/購物|百貨|市場|outlet|商店街/i.test(title)) return {Icon:ShoppingBagOutlined,label:'購物',color:'#b64378'}
  if (/寺|神社|宮|城|教堂|古蹟/.test(title)) return {Icon:TempleBuddhist,label:'古蹟',color:'#b04537'}
  if (/山|湖|公園|池|瀑布|峽|海岸|森林/.test(title)) return {Icon:ParkOutlined,label:'自然',color:'#40804a'}
  return {Icon:CameraAltOutlined,label:'景點',color:'#007579'}
}

export function stops(title:string) {
  return title.replace(/^(前往|參觀|宿 |Check\s*in\s*)/i,'').split('、').map(s=>s.trim()).filter(s=>
    s && !/^(早餐|午餐|晚餐|出發|賦歸|回程|返家|自由活動|退房|check\s*out.*|飯店|休息|搭機|購物)$/i.test(s))
}
