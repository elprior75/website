import { Link } from 'react-router'
import { stations } from '../types/stations'
import { Tiles } from './Tiles'

type HomeProps = {
    title: string
}

export function Home({ title }: HomeProps) {
    return (
    <main className="home"> 
        <h1>{title}</h1>
        <ul className="board">
            {stations.map((station) => (
                <li key={station.name}>
                    <Link to={`/station/${station.slug}`} className="row">
                    <Tiles text={station.name} length={12} />
                    <span>{station.platform}</span>
                    <span className={station.status}>{station.status}</span>
                    </Link>
                </li>
            ))}
        </ul>
    </main>
    )
}