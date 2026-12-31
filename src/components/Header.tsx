import { Link, NavLink } from 'react-router'
import { SECTION_KEYS, SECTIONS } from '../content/posts'

type HeaderProps = {
    header: string
}

export function Header({ header }: HeaderProps) {
    return (
        <header className="masthead wrap">
            <Link to="/" className="wordmark">
                {header}
            </Link>
            <nav>
                {SECTION_KEYS.map((key) => (
                    <NavLink key={key} to={SECTIONS[key].path}>
                        {SECTIONS[key].name}
                    </NavLink>
                ))}
                <NavLink to="/photographs">Photography</NavLink>
                <NavLink to="/about-me">About</NavLink>
            </nav>
        </header>
    )
}
