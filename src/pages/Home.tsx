import { Link } from 'react-router'
import { posts, SECTION_KEYS, SECTIONS } from '../content/posts'
import { PostIndex } from '../components/PostIndex'

const SHOWN = 5

export function Home() {
    return (
        <main className="wrap">
            <h1 className="intro">Things I build, things I write, and places I go.</h1>
            {SECTION_KEYS.map((key) => (
                <section key={key} className="home-section" aria-labelledby={`${key}-title`}>
                    <h2 id={`${key}-title`}>
                        <Link to={SECTIONS[key].path}>{SECTIONS[key].name}</Link>
                    </h2>
                    <PostIndex section={key} posts={posts[key].slice(0, SHOWN)} />
                </section>
            ))}
        </main>
    )
}
