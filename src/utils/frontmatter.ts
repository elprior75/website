/**
 * Splits a markdown file into its frontmatter and body.
 *
 *   ---
 *   title: Departures Board
 *   date: 2026-12
 *   ---
 *   The article starts here.
 *
 */
export function parseFrontmatter(raw: string) {
    const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/)
    if (!match) return { data: {} as Record<string, string>, body: raw }

    const data: Record<string, string> = {}
    for (const line of match[1].split(/\r?\n/)) {
        const colon = line.indexOf(':')
        if (colon === -1) continue
        const key = line.slice(0, colon).trim()
        const value = line
            .slice(colon + 1)
            .trim()
            .replace(/^(['"])(.*)\1$/, '$2') // drop wrapping quotes
        if (key) data[key] = value
    }
    return { data, body: match[2] }
}
