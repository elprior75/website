import type { ComponentType } from 'react'
import { DeparturesBoardArticle } from '../components/articles/DeparturesBoard'
export type Section = 'code' | 'writing'

export type Post = {
    slug: string
    title: string
    date: string // YYYY-MM
    summary: string
    Body: ComponentType
}

export const SECTIONS: Record<Section, { name: string; path: string; blurb: string }> = {
    code: { name: 'Code', path: '/code', blurb: 'Bits I build & how I build them.' },
    writing: { name: 'Writing', path: '/writing', blurb: 'Blogs, essays, rambles, etc.' },
}

export const SECTION_KEYS = Object.keys(SECTIONS) as Section[]

export const posts: Record<Section, Post[]> = {
    code: [
        {
            slug: 'departures-board',
            title: 'Departures Board',
            date: '2026-12',
            summary: 'Rolling letters in React, styled as a clickable departures board.',
            Body: DeparturesBoardArticle,
        },
    ],
    writing: [],
}
