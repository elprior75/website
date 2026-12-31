import './gallery.css'
import { albums } from './photographs'
import { Gallery } from './Gallery'

export function PhotographsPage() {
    return (
        <main>
            <header className="post-head wrap">
                <h1>Photographs</h1>
                <p className="standfirst">Photos I take in the places I go.</p>
            </header>
            {albums.map((a) => (
                <section key={a.slug} className="photo-section" aria-labelledby={`${a.slug}-title`}>
                    <header className="wrap">
                        <h2 id={`${a.slug}-title`}>{a.title}</h2>
                        {a.date && <p className="quiet">{a.date}</p>}
                    </header>
                    <Gallery photos={a.photos} label={`Photographs of ${a.title}`} />
                </section>
            ))}
        </main>
    )
}
