type Stop = {
    text: string,
    translation?: string,
    lang?: string,
}

export const aboutStops: Stop[] = [
    { text: 'My name is El.' },
    { text: 'I started developing 2 years ago.' },
    { text: 'I am studying Norwegian.', translation: 'Jeg studerer norsk.', lang: 'nb' },
    { text: 'I am also studying Japanese.', translation: '私も日本語を勉強しています。', lang: 'ja' },
]