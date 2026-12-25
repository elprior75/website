import { aboutStops } from "../stops"

export function AboutMe() {
    return (
        <main>
            <div className="sign">
                <p className="sign-ja" lang="ja">自己紹介</p>
                <h1>About Me</h1>
            </div>
            <ol className="line-map">
                {aboutStops.map((stop) => (
                    <li key={stop.text} className="stop">
                        <span className="stop=text">{stop.text}</span>
                        {stop.translation && (
                            <span className="stop-translation" lang={stop.lang}>{stop.translation}</span>
                        )}
                    </li>
                ))}
            </ol>        
        </main>
    )
}