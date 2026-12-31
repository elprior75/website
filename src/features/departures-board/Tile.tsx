import { useEffect, useState } from 'react'

type TileProps = {
    letter: string
}
const REEL = ' ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789-'

export function Tile({ letter }: TileProps) {
    const [shown, setShown] = useState(' ') //useState(' ') = memory, shown = what is displayed now, call setShown -> change shown, redraw the tile
    const target = letter.toUpperCase()
    useEffect(() => {
        // tile appears on screen -> useEffect runs code
        if (shown === target) return // stop the roll once target letter is reached

        const timer = setTimeout(() => {
            const next = (REEL.indexOf(shown) + 1) % REEL.length // go back to the start after last reel character is reached
            setShown(REEL[next])
        }, 80)
        return () => clearTimeout(timer) // cancel the timer if tile is shown, ie if user clicks through to a station
    }, [shown, target])
    return (
        <span className="tile">
            <span key={shown} className="tile-letter">
                {shown}
            </span>
        </span>
    ) // key={shown} = change the key once element appears -> throw away old span + create new -> roll animation plays for each letter
}
