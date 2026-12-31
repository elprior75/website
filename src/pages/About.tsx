import { aboutStops } from '../content/stops'
import './About.css'

export function AboutMe() {
    return (
        <main className="wrap">
            <header className="post-head">
                <h1>About Me</h1>
            </header>
            <ol className="line-map">
                {aboutStops.map((stop) => (
                    <li key={stop.text} className="stop">
                        <span className="stop-text">{stop.text}</span>
                        {stop.subtext && (
                            <span className="stop-translation" lang={stop.lang}>
                                {stop.subtext}
                            </span>
                        )}
                    </li>
                ))}
            </ol>
        </main>
    )
}
