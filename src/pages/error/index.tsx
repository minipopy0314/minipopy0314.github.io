import { Link } from 'react-router-dom'

export default function Missing() {
  return <section className="wrap empty">
    <h1>找不到這趟旅程</h1>
    <Link to="/">返回旅程紀錄</Link>
  </section>
}
