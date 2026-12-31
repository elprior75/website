import './gallery.css'
import { albums } from './photographs'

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
                    <ul className="photo-grid">
                        {a.photos.map((p) => (
                            <li
                                key={p.id}
                                style={{ '--ratio': p.width / p.height } as React.CSSProperties}
                            >
                                <img
                                    src={p.thumbUrl}
                                    alt={p.alt}
                                    width={p.height}
                                    height={p.height}
                                    loading="lazy"
                                />
                                {p.caption && <p>{p.caption}</p>}
                            </li>
                        ))}
                    </ul>
                </section>
            ))}
        </main>
    )
}
