import { useEffect } from 'react'
import { Link, Route, Routes, useLocation } from 'react-router-dom'
import { Button, Chip, Container, Divider, MenuItem, MenuList, ThemeProvider, Typography, createTheme } from '@mui/material'
import trips from '../home/trips.json'
import plans from '../home/plans.json'
import Details from '../details'
import Missing from '../error'
import ClassicDetails from './ClassicDetails'
import './classic.css'

const theme = createTheme({palette:{mode:'dark'}})
const entries = [
  ...trips.map(t => ({...t,title:t.title+'('+t.places+')'})),
  ...plans.map(t => ({...t,url:''})),
].sort((a,b) => (a.date || '9999').localeCompare(b.date || '9999'))

function ClassicHome() {
  const {pathname} = useLocation()
  useEffect(() => {document.title = 'Travel Log'},[])
  const country = pathname === '/japan' ? '日本' : pathname === '/europe' ? '歐洲' : ''
  const list = entries.filter(t => (!country || t.country===country) && (pathname!=='/plans' || !t.url))
  return <>
    {pathname !== '/' && <Link to="/">返回首頁</Link>}
    {['日本','歐洲','美加','南韓'].map(region => {
      const rows = list.filter(t => t.country === region)
      return rows.length > 0 && <section key={region}>
        <Typography variant="h4" mt={5} mb={2}>{region}</Typography>
        <Divider/>
        <MenuList>
          {rows.map(item => {
            const label = <><Chip size="small" sx={{mr:1}} label={item.date || '--'}
              color={item.url ? 'primary' : item.date ? 'secondary' : 'default'}/>
              {item.title}{!item.date && '-計畫中'}</>
            return item.url ?
              <MenuItem key={item.url} component={Link} to={item.url}>{label}</MenuItem> :
              <li className="planned" key={item.title}>{label}</li>
          })}
        </MenuList>
      </section>
    })}
  </>
}

export default function Classic({onSwitch}:{onSwitch:()=>void}) {
  const {pathname} = useLocation()
  return <ThemeProvider theme={theme}>
    <Container className="classicPage">
      <div className="classicSwitch"><Button variant="outlined" onClick={onSwitch}>回到新版</Button></div>
      <Routes>
        {['/','/home','/plans','/japan','/europe'].map(path =>
          <Route key={path} path={path} element={<ClassicHome/>}/>)}
        <Route path="/:region/:id" element={<Details key={pathname} classic={ClassicDetails}/>}/>
        <Route path="*" element={<Missing/>}/>
      </Routes>
    </Container>
  </ThemeProvider>
}
