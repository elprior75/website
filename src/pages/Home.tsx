import { Link } from 'react-router'
import { posts, SECTION_KEYS, SECTIONS } from '../content/posts'
import { PostIndex } from '../components/PostIndex'
import { coverPhoto } from '../features/gallery/photographs'

const cover = coverPhoto()

const SHOWN = 5

export function Home() {
    return (
        <main>
            <h1 className="intro wrap">Things I build, things I write, and places I go.</h1>
            {cover && (
                <figure className="cover">
                    <Link to="/photographs">
                        <img
                            src={cover.photo.url}
                            alt={cover.photo.alt}
                            width={cover.photo.width}
                            height={cover.photo.height}
                        />
                    </Link>
                    <figcaption className="quiet">
                        {cover.album.title}, {cover.album.date}.{' '}
                        <Link to="/photographs">More photographs</Link>
                    </figcaption>
                </figure>
            )}
            {SECTION_KEYS.map((key) => (
                <section key={key} className="home-section wrap" aria-labelledby={`${key}-title`}>
                    <h2 id={`${key}-title`}>
                        <Link to={SECTIONS[key].path}>{SECTIONS[key].name}</Link>
                    </h2>
                    <PostIndex section={key} posts={posts[key].slice(0, SHOWN)} />
                </section>
            ))}
        </main>
    )
}
