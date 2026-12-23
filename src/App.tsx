import { Routes, Route } from 'react-router'
import './App.css'
import { StationPage } from './components/StationPage'
import { Header } from './components/Header'
import { Home } from './components/Home'

function App() {
  return (
    <>
      <Header header="El Prior Dev" />
      <Routes>
        <Route path="/" element={<Home title="Departures" />} />
        <Route path= "/station/:slug" element={<StationPage/>} />
      </Routes>
    </>
  )
}


export default App
