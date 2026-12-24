import { ConfirmationNumberOutlined, DirectionsBike, DirectionsBus, ExpandMore, PaymentsOutlined, SimCardOutlined, TrainOutlined } from '@mui/icons-material'

function expenseIcon(item:string) {
  if (/eSIM/i.test(item)) return SimCardOutlined
  if (item.includes('單車')) return DirectionsBike
  if (item.includes('巴士')) return DirectionsBus
  if (/入場|觀瀑/.test(item)) return ConfirmationNumberOutlined
  if (/JR|Skyliner|券|車票|特快|電車|纜車/.test(item)) return TrainOutlined
  return PaymentsOutlined
}

// Only split explicit per-person prices. Preserve free text and alternative plans.
function parseExpense(item:string) {
  const match = item.match(/^(.*?)([\d,]+)?(日圓|新台幣)\/人$/)
  if (!match || /\d\(.*\)$/.test(match[1])) return {name:item}
  const [,name,amount,currency] = match
  const unit = currency === '日圓' ? '¥' : 'NT$'
  return {
    name: name.trim().replace(/<->/g,' ↔ ').replace(/->/g,' → ').replace(/片道$/, '（單程）'),
    amount: amount ? unit+' '+Number(amount.replace(/,/g,'')).toLocaleString('zh-TW') : '待確認',
  }
}

export default function Expenses({items}:{items:string[]}) {
  return <details className="bookings">
    <summary><PaymentsOutlined/>必要開支 · {items.length} 項<ExpandMore/></summary>
    <div className="expenses">
      <div className="expenseHead"><span>項目</span><span>每人費用</span></div>
      <ul>
        {items.map((item,index) => {
          const Icon = expenseIcon(item)
          const {name,amount} = parseExpense(item)
          return <li key={index}>
            <span className="expenseIcon"><Icon/></span>
            <span>{name}</span>
            {amount && <b>{amount}</b>}
          </li>
        })}
      </ul>
    </div>
  </details>
}
