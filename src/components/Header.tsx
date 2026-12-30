import { Link, NavLink } from 'react-router'

type HeaderProps = {
    header: string
}

export function Header({ header }: HeaderProps) {
    return (
        <header className="masthead wrap">
            <Link to="/" className="wordmark">
                {header}
                <span lang="ja">エル・プリオル</span>
            </Link>
            <nav>
                <NavLink to="/">Departures</NavLink>
                <NavLink to="/about-me">About Me</NavLink>
            </nav>
        </header>
    )
}
