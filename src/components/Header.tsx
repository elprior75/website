type HeaderProps = {
    header: string
}

export function Header({ header }: HeaderProps) {
    return <h1>{header}</h1>
}