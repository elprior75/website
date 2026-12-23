type Station = {
    slug: string,
    name: string,
    platform: string,
    status: 'active' | 'inactive',
}

export const stations: Station[] = [
    { slug : 'osaka', name: 'Osaka', platform: '1', status: 'inactive' },
    { slug : 'kyoto', name: 'Kyoto', platform: '2', status: 'inactive'},
    { slug : 'record-club', name: 'Record Club', platform: '3', status: 'active'},
]