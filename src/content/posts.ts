import { parseFrontmatter } from '../utils/frontmatter'

export type Section = 'code' | 'writing'

export type Post = {
    slug: string
    title: string
    date: string // YYYY-MM
    summary: string
    body: string // markdown
}

export const SECTIONS: Record<Section, { name: string; path: string; blurb: string }> = {
    code: { name: 'Code', path: '/code', blurb: 'Bits I build & how I build them.' },
    writing: { name: 'Writing', path: '/writing', blurb: 'Blogs, essays, rambles, etc.' },
}

export const SECTION_KEYS = Object.keys(SECTIONS) as Section[]

// Every markdown file in posts/<section>/<slug>.md, read as plain text at build time.
const files = import.meta.glob<string>('./posts/*/*.md', {
    query: '?raw',
    import: 'default',
    eager: true,
})

function loadPosts(): Record<Section, Post[]> {
    const loaded: Record<Section, Post[]> = { code: [], writing: [] }

    for (const [path, raw] of Object.entries(files)) {
        // './posts/code/departures-board.md' -> section 'code', slug 'departures-board'
        const [, , section, file] = path.split('/')
        if (!(section in SECTIONS)) throw new Error(`${path}: unknown section "${section}"`)

        const { data, body } = parseFrontmatter(raw)
        for (const field of ['title', 'date', 'summary']) {
            if (!data[field]) throw new Error(`${path}: frontmatter is missing "${field}"`)
        }

        loaded[section as Section].push({
            slug: file.replace(/\.md$/, ''),
            title: data.title,
            date: data.date,
            summary: data.summary,
            body,
        })
    }

    // Newest first. YYYY-MM strings sort correctly as text.
    for (const list of Object.values(loaded)) list.sort((a, b) => b.date.localeCompare(a.date))
    return loaded
}

export const posts = loadPosts()
