import { Link } from "react-router";
import { SECTIONS, type Post, type Section } from "../types/posts";
import { monthOf } from "../utils/datesHelper";

type PostIndexProps = { 
    section: Section,
    posts: Post[],
}

export function PostIndex({ section, posts }: PostIndexProps) {
    if (!posts.length) return <p className="quiet">Nothing here yet.</p>
    return (
        <ul className="index">
            {posts.map((p) => (
                <li key={p.slug}>
                    <span className="quiet">{monthOf(p.date)}</span>
                    <div>
                        <Link to={`${SECTIONS[section].path}/${p.slug}`}>{p.title}</Link>
                        <p>{p.summary}</p>
                    </div>
                </li>
            ))}
        </ul>
    )
}