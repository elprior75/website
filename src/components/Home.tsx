import { stations } from '../stations'

type Home = {
    title: string
}

export function Home({ title }: Home) {
    return (
    <main> 
        <h2>{title}</h2>
        <ul className="board">
            {stations.map((station) => (
                <li key={station.name} className="row">
                    <span>{station.name}</span>
                    <span>{station.platform}</span>
                    <span className={station.status}>{station.status}</span>
                </li>
            ))}
        </ul>
    </main>
    )
}