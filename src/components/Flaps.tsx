import { Flap } from './Flap'

type FlapsProps = {
    text: string,
    length: number
}

export function Flaps({text, length} : FlapsProps) {
    const letters = text.padEnd(length, ' ').split('')
    return(
        <span className="flaps">
            {letters.map((letter, index) => (
                <Flap key={index} letter={letter} />
            ))}
        </span>
    )
}