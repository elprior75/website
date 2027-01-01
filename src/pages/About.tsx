import { aboutStops } from '../content/stops'
import './About.css'

export function AboutMe() {
    return (
        <main>
            <header className="post-head wrap">
                <h1>About Me</h1>
            </header>
            <div className="about-body">
                <img
                    className="portrait"
                    src="/about-me.webp"
                    alt="The owner of the website, El, in a black and white mirror selfie with a compact camera"
                    width={640}
                    height={640}
                />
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
            </div>
        </main>
    )
}
