type Station = {
    slug: string,
    name: string,
    nameJa?: string,
    platform: string,
    description: string,
    status: 'active' | 'inactive',
}

export const stations: Station[] = [
    { slug : 'osaka', name: 'Osaka', nameJa: '大阪',  platform: '1', description: 'You have now arrived at Osaka Station!', status: 'inactive' },
    { slug : 'kyoto', name: 'Kyoto', nameJa: '京都', platform: '2', description: 'You have now arrived at Kyoto Station!', status: 'inactive'},
    { slug : 'record-club', name: 'Record Club', platform: '3', description: 'You have now arrived at Record Club Station!', status: 'active'},
]