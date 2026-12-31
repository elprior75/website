/*
 * Local script to prepare my photos for the site's photo gallery with `npm run photos`.
 * Each folder in src/assets/photographs is one album.
 */

import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join, parse, resolve } from 'node:path'
import sharp from 'sharp'

type Photo = {
    id: string
    url: string
    thumbUrl: string
    width: number
    height: number
    alt: string
    caption: string // shown under the photo in the gallery
    description: string // shown in the full-size viewer
    order: number | null // 1 = first position in album. null = keep its place in photographs.json
    visible: boolean // false = left off the site
}
type Album = { slug: string; title: string; date: string; photos: Photo[] }

const root = resolve(import.meta.dirname, '..')
const originals = join(root, 'src/assets/photographs')
const listFile = join(root, 'src/features/gallery/photographs.json')
const before: Album[] = existsSync(listFile) ? JSON.parse(readFileSync(listFile, 'utf8')) : []

const folders = readdirSync(originals, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name)

const albums: Album[] = []
for (const slug of folders) {
    const known = before.find((a) => a.slug === slug)
    const out = join(root, 'public/photos', slug)
    mkdirSync(out, { recursive: true })
    const album: Album = {
        slug,
        title: known?.title ?? slug[0].toUpperCase() + slug.slice(1),
        date: known?.date ?? '',
        photos: [],
    }
    const files = readdirSync(join(originals, slug))
        .filter((f) => /\.(jpe?g|png|webp)$/i.test(f))
        .sort()

    // Keep the order photos already have in photographs.json; new photos go at the end.
    // (sort is stable, so new photos stay alphabetical among themselves.)
    const order = (file: string) => {
        const i = known?.photos.findIndex((p) => p.id === parse(file).name) ?? -1
        return i === -1 ? Number.MAX_SAFE_INTEGER : i
    }
    files.sort((a, b) => order(a) - order(b))
    for (const file of files) {
        const id = parse(file).name
        const image = sharp(join(originals, slug, file)).rotate()
        const { width, height } = await image
            .clone()
            .resize({ width: 2200, height: 2200, fit: 'inside', withoutEnlargement: true })
            .webp({ quality: 82 })
            .toFile(join(out, `${id}.webp`))
        await image
            .clone()
            .resize({ width: 1100, height: 1100, fit: 'inside', withoutEnlargement: true })
            .webp({ quality: 78 })
            .toFile(join(out, `${id}-thumb.webp`))
        const old = known?.photos.find((p) => p.id === id)
        album.photos.push({
            id,
            url: `/photos/${slug}/${id}.webp`,
            thumbUrl: `/photos/${slug}/${id}-thumb.webp`,
            width,
            height,
            alt: old?.alt ?? '',
            caption: old?.caption ?? '',
            description: old?.description ?? '',
            order: old?.order ?? null,
            visible: old?.visible ?? true,
        })
    }
    albums.push(album)
    console.log(`${album.title} ${album.photos.length} photographs`)
}
writeFileSync(listFile, `${JSON.stringify(albums, null, 2)}\n`)
