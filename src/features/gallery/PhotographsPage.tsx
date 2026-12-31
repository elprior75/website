import './gallery.css'
import { albums } from './photographs'
import { Gallery } from './Gallery'

export function PhotographsPage() {
    return (
        <main>
            <header className="post-head wrap">
                <h1>Photography</h1>
                <p className="standfirst">Welcome to amateur hour.</p>
            </header>
            {albums.map((a) => (
                <section key={a.slug} className="photo-section" aria-labelledby={`${a.slug}-title`}>
                    <header className="wrap">
                        <h2 id={`${a.slug}-title`}>{a.title}</h2>
                        {a.date && <p className="quiet">{a.date}, Kodak C1013</p>}
                    </header>
                    <Gallery photos={a.photos} label={`Photographs of ${a.title}`} />
                </section>
            ))}
        </main>
    )
}
