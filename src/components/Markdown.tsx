import ReactMarkdown, { type Components } from 'react-markdown'
import { Link } from 'react-router'
import { EMBEDS } from '../content/embeds'

const components: Components = {
    // Links inside the site use the router, so they don't reload the page.
    a({ href = '', children }) {
        if (href.startsWith('/')) return <Link to={href}>{children}</Link>
        return (
            <a href={href} target="_blank" rel="noopener noreferrer">
                {children}
            </a>
        )
    },

    // A fenced ```embed block becomes a live component with an optional caption, so I can render actual code components on a blog article-type page
    pre({ node, children }) {
        const code = node?.children[0]
        const isEmbed =
            code?.type === 'element' &&
            code.tagName === 'code' &&
            String(code.properties.className ?? '').includes('language-embed')

        if (code?.type === 'element' && isEmbed) {
            const text = code.children.map((c) => (c.type === 'text' ? c.value : '')).join('')
            const [name, ...caption] = text.trim().split('\n')
            const Embed = EMBEDS[name.trim()]
            if (!Embed) return <p className="quiet">Unknown embed: {name}</p>
            return (
                <figure>
                    <Embed />
                    {caption.length > 0 && <figcaption>{caption.join(' ')}</figcaption>}
                </figure>
            )
        }
        return <pre>{children}</pre>
    },
}

export function Markdown({ children }: { children: string }) {
    return <ReactMarkdown components={components}>{children}</ReactMarkdown>
}
