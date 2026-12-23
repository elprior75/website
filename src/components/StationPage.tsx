import { Link, useParams } from 'react-router'
import { stations } from '../stations'

export function StationPage() {
    const { slug } = useParams()
    const station = stations.find((p => p.slug === slug))
    if (!station) return <p>No station here</p>
    return (
        <main>
            <div className="sign">
                {station.nameJa && <p className="sign-ja" lang="ja">{station.nameJa}</p>}
                <h2>{station.name}</h2>
            </div>
            <div className="details"> 
                <p>Platform {station.platform}</p>
                <p className={station.status}>{station.status}</p>
                <p>{station.description}</p>
                <Link to={"/"}>Back to departures</Link>
            </div>
        </main>
    )
}