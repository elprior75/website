type Stop = {
    text: string
    subtext?: string
    lang?: string
}

export const aboutStops: Stop[] = [
    { text: 'My name is El.' },
    {
        text: 'I started developing 2 years ago.',
        subtext:
            'I specialise professionally in Platform Engineering, DevOps / DevSecOps and Cloud Computing (AWS)',
    },
    { text: 'I am studying Norwegian.', subtext: 'Jeg studerer norsk.', lang: 'nb' },
    { text: 'I am also studying Japanese.', subtext: '私も日本語を勉強しています。', lang: 'ja' },
]
