import { Link, useParams } from 'react-router'
import { posts, SECTIONS, type Section } from '../content/posts'
import { monthOf } from '../utils/datesHelper'
import { Markdown } from '../components/Markdown'

type PostPageProps = {
    section: Section
}

export function PostPage({ section }: PostPageProps) {
    const { slug } = useParams()
    const post = posts[section].find((p) => p.slug === slug)
    if (!post)
        return (
            <main className="wrap">
                <p>No post here.</p>
            </main>
        )

    const { name, path } = SECTIONS[section]
    return (
        <main className="wrap">
            <article>
                <header className="post-head">
                    <p className="quiet">{monthOf(post.date)}</p>
                    <h1>{post.title}</h1>
                    <p className="standfirst">{post.summary}</p>
                </header>
                <div className="prose">
                    <Markdown>{post.body}</Markdown>
                </div>
            </article>
            <p className="neighbours">
                <Link to={path}>All {name.toLowerCase()}</Link>
            </p>
        </main>
    )
}
