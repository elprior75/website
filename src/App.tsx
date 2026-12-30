import { Routes, Route } from 'react-router'
import './App.css'
import { StationPage } from './components/StationPage'
import { Header } from './components/Header'
import { Home } from './components/Home'
import { AboutMe } from './components/About'
import { Footer } from './components/Footer'

function App() {
    return (
        <>
            <Header header="El Prior" />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/station/:slug" element={<StationPage />} />
                <Route path="/about-me" element={<AboutMe />} />
            </Routes>
            <Footer name="El Prior" />
        </>
    )
}

export default App
