import { Link } from 'react-router'
import './board.css'
import { stations } from './stations'
import { Tiles } from './Tiles'

export function Board() {
    return (
        <ul className="board" aria-label="Departures">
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
    )
}
