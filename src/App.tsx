import { Routes, Route } from 'react-router'
import './App.css'
import { StationPage } from './components/StationPage'
import { Header } from './components/Header'
import { Home } from './components/Home'
import { AboutMe } from './components/About'
import { Footer } from './components/Footer'
import { SectionPage } from './components/SectionPage'
import { PostPage } from './components/PostPage'

function App() {
    return (
        <>
            <Header header="El Prior" />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/station/:slug" element={<StationPage />} />
                <Route path="/about-me" element={<AboutMe />} />
                <Route path="/code" element={<SectionPage section="code" />} />
                <Route path="/writing" element={<SectionPage section="writing" />} />
                <Route path="/code/:slug" element={<PostPage section="code" />} />
                <Route path="/writing/:slug" element={<PostPage section="writing" />} />
            </Routes>
            <Footer name="El Prior" />
        </>
    )
}

export default App
