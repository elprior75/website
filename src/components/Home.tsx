import { Link } from 'react-router'
import { stations } from '../stations'

type Home = {
    title: string
}

export function Home({ title }: Home) {
    return (
    <main className="home"> 
        <h1>{title}</h1>
        <ul className="board">
            {stations.map((station) => (
                <li key={station.name}>
                    <Link to={`/station/${station.slug}`} className="row">
                    <span>{station.name}</span>
                    <span>{station.platform}</span>
                    <span className={station.status}>{station.status}</span>
                    </Link>
                </li>
            ))}
        </ul>
    </main>
    )
}