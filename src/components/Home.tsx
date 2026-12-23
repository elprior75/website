type Station = {
    name: string,
    platform: string,
    status: 'active' | 'inactive'
}

const stations: Station[] = [
    { name: 'Osaka', platform: '1', status: 'inactive' },
    { name: 'Kyoto', platform: '2', status: 'inactive'},
    { name: 'Record Club', platform: '3', status: 'active'},
]

type HomeProps = {
    title: string
}

export function Home({ title }: HomeProps) {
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