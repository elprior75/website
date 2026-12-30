import { Tile } from './Tile'

type TileProps = {
    text: string
    length: number
}

export function Tiles({ text, length }: TileProps) {
    const letters = text.padEnd(length, ' ').split('')
    return (
        <span className="tiles">
            {letters.map((letter, index) => (
                <Tile key={index} letter={letter} />
            ))}
        </span>
    )
}
