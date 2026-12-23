import { Link } from 'react-router'

type Header = {
    header: string
}

export function Header({ header }: Header) {
    return (
        <header className="site-header">
            <Link to="/">{header}</Link>
        </header>
    )
}