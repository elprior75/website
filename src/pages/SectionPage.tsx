import { posts, SECTIONS, type Section } from '../content/posts'
import { PostIndex } from '../components/PostIndex'

type SectionPageProps = {
    section: Section
}

export function SectionPage({ section }: SectionPageProps) {
    const { name, blurb } = SECTIONS[section]
    return (
        <main className="wrap">
            <header className="post-head">
                <h1>{name}</h1>
                <p className="standfirst">{blurb}</p>
            </header>
            <PostIndex section={section} posts={posts[section]} />
        </main>
    )
}
