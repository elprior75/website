import { useEffect, useState } from "react";

type FlapProps = {
    letter: string
}

export function Flap({ letter }: FlapProps) {
    const [shown, setShown] = useState(' ') //useState(' ') = memory, shown = what is displayed now, call setShown -> change shown, redraw the tile

    useEffect(() => { // tile appears on screen -> useEffect runs code
        const timer = setTimeout(() => setShown(letter), 1000) // show real letter after 1 second timer
        return () => clearTimeout(timer) // cancel the timer if the tile disppears first e.g user clicks through to a station
    }, [letter])
    
    return <span className="flap">{shown}</span>
}