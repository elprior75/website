import { useEffect, useRef, useState } from 'react'
import type { Photo } from './photographs'

type GalleryProps = {
    photos: Photo[]
    label: string
}

const MAX_COLUMNS = 2
const MIN_COLUMN = 288
const GAP = 20

function columnsFor(width: number) {
    return Math.max(1, Math.min(MAX_COLUMNS, Math.floor((width + GAP) / (MIN_COLUMN + GAP))))
}

export function Gallery({ photos, label }: GalleryProps) {
    const dialog = useRef<HTMLDialogElement>(null)
    const grid = useRef<HTMLDivElement>(null)
    const previousButton = useRef<HTMLButtonElement>(null)
    const nextButton = useRef<HTMLButtonElement>(null)
    const [at, setAt] = useState(0)
    const [count, setCount] = useState(() => columnsFor(window.innerWidth))

    useEffect(() => {
        const el = grid.current
        if (!el) return
        const observer = new ResizeObserver(([entry]) =>
            setCount(columnsFor(entry.contentRect.width)),
        )
        observer.observe(el)
        return () => observer.disconnect()
    }, [])

    if (!photos.length) return null
    const photo = photos[at]
    const step = (by: number) => setAt((i) => (i + by + photos.length) % photos.length)

    // Deal photos into columns left to right like a deck of cards:
    const columns = Array.from({ length: count }, () => [] as { photo: Photo; index: number }[])
    photos.forEach((p, index) => columns[index % count].push({ photo: p, index }))

    return (
        <section aria-label={label}>
            <div className="photo-grid" ref={grid}>
                {columns.map((column, c) => (
                    <ul key={c} className="photo-column">
                        {column.map(({ photo: p, index: i }) => (
                            <li key={p.id}>
                                <button
                                    onClick={() => {
                                        setAt(i)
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
                ))}
            </div>
            <dialog
                ref={dialog}
                className="lightbox"
                aria-label="Photo viewer"
                onClick={(e) => {
                    const target = e.target as HTMLElement
                    if (target === e.currentTarget || target.classList.contains('lightbox-stage'))
                        e.currentTarget.close()
                }}
                onKeyDown={(e) => {
                    if (e.key === 'ArrowRight') {
                        step(1)
                        nextButton.current?.focus()
                    }
                    if (e.key === 'ArrowLeft') {
                        step(-1)
                        previousButton.current?.focus()
                    }
                }}
            >
                <figure>
                    <div className="lightbox-stage">
                        <img
                            src={photo.url}
                            alt={photo.alt}
                            width={photo.width}
                            height={photo.height}
                        />
                    </div>
                    <figcaption>
                        <div className="lightbox-text">
                            {photo.caption && <p>{photo.caption}</p>}
                            {photo.description && (
                                <p className="lightbox-description">{photo.description}</p>
                            )}
                        </div>
                        <span className="lightbox-controls">
                            <button ref={previousButton} onClick={() => step(-1)}>
                                Previous
                            </button>
                            <span className="lightbox-counter">
                                {at + 1} / {photos.length}
                            </span>
                            <button ref={nextButton} onClick={() => step(1)}>
                                Next
                            </button>
                            <button onClick={() => dialog.current?.close()}>Close</button>
                        </span>
                    </figcaption>
                </figure>
            </dialog>
        </section>
    )
}
