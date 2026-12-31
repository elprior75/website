const MONTHS = [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December',
]

/** "2026-12" becomes "December 2026". */
export function monthOf(date: string) {
    const [y, m] = date.split('-')
    return `${MONTHS[Number(m) - 1]} ${y}`
}
