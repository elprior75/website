type FooterProps = {
    name: string
}

export function Footer({ name }: FooterProps) {
    return (
        <footer className="footer wrap">
            <p>{name}</p>
            <nav>
                <a href="https://github.com/elprior75">GitHub</a>
            </nav>
        </footer>
    )
}