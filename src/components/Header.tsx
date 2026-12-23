import { Link } from 'react-router'

type HeaderProps = {
    header: string
}

export function Header({ header }: HeaderProps) {
    return (
        <header className="site-header">
            <Link to="/">{header}</Link>
        </header>
    )
}