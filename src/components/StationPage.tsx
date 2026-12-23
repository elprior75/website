import { Link, useParams } from 'react-router'
import { stations } from '../stations'

export function StationPage() {
    const { slug } = useParams()
    const station = stations.find((p => p.slug === slug))
    if (!station) return <p>No station here</p>
    return (
        <main>
            <h2>{station.name}</h2>
            <p>Platform {station.platform}</p>
            <p className={station.status}>{station.status}</p>
            <p>{station.description}</p>
            <Link to={"/"}>Back to departures</Link>
        </main>
    )
}