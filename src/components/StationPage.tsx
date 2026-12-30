import { Link, useParams } from 'react-router'
import { stations } from '../types/stations'

export function StationPage() {
    const { slug } = useParams()
    const station = stations.find((p) => p.slug === slug)
    if (!station) return <p>No station here</p>
    return (
        <main className="wrap">
            <header className="post-head">
                <h1>
                    {station.name}
                    {station.nameJa && <span lang="ja">{station.nameJa}</span>}
                </h1>
                <p className="standfirst">You have now arrived at {station.name} Station!</p>
            </header>
            <p>
                <Link to="/code/departures-board">Back to departures</Link>
            </p>
        </main>
    )
}
