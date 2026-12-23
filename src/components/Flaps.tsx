type FlapsProps = {
    text: string,
    length: number
}

export function Flaps({text, length} : FlapsProps) {
    const letters = text.padEnd(length, ' ').split('')
    return(
        <span className="flaps">
            {letters.map((letter, index) => (
                <span key={index} className="flap">{letter}</span>
            ))}
        </span>
    )
}