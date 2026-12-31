import { useRef, useState } from 'react'
import type { Photo } from './photographs'

type GalleryProps = {
    photos: Photo[]
    label: string
}

export function Gallery({ photos, label }: GalleryProps) {
    const dialog = useRef<HTMLDialogElement>(null)
    const [at, setAt] = useState(0)
    if (!photos.length) return null
    const photo = photos[at]
    const step = (by: number) => setAt((i) => (i + by + photos.length) % photos.length)

    return (
        <section aria-label={label}>
            <ul className="photo-grid">
                {photos.map((p, i) => (
                    <li key={p.id} style={{ '--ratio': p.width / p.height } as React.CSSProperties}>
                        <button
                            onClick={() => {
                                setInterval(i)
                                dialog.current?.showModal()
                            }}
                            aria-label={`Enlarge photo ${i + 1}: ${p.alt}`}
                        >
                            <img
                                src={p.thumbUrl}
                                alt=""
                                width={p.width}
                                height={p.height}
                                loading="lazy"
                            />
                        </button>
                        {p.caption && <p>{p.caption}</p>}
                    </li>
                ))}
            </ul>
            <dialog
                ref={dialog}
                className="lightbox"
                aria-label="Photo viewer"
                onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
                onKeyDown={(e) => {
                    if (e.key === 'ArrowRight') step(1)
                    if (e.key === 'ArrowLeft') step(-1)
                }}
            >
                <figure>
                    <img
                        src={photo.url}
                        alt={photo.alt}
                        width={photo.width}
                        height={photo.height}
                    />
                    <figcaption>
                        <span>{photo.caption}</span>
                        <span className="lightbox-controls">
                            <button onClick={() => step(-1)}>Previous</button>
                            <span>
                                {at + 1} / {photos.length}
                            </span>
                            <button onClick={() => step(1)}>Next</button>
                            <button onClick={() => dialog.current?.close()}>Close</button>
                        </span>
                    </figcaption>
                </figure>
            </dialog>
        </section>
    )
}
