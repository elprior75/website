import { Routes, Route } from 'react-router'
import { StationPage } from './features/departures-board/StationPage'
import { Header } from './components/Header'
import { Home } from './pages/Home'
import { AboutMe } from './pages/About'
import { Footer } from './components/Footer'
import { SectionPage } from './pages/SectionPage'
import { PostPage } from './pages/PostPage'
import { PhotographsPage } from './features/gallery/PhotographsPage'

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
                <Route path="/photographs" element={<PhotographsPage />} />
            </Routes>
            <Footer name="El Prior" />
        </>
    )
}

export default App
