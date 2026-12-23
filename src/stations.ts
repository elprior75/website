type Station = {
    slug: string,
    name: string,
    nameJa?: string,
    platform: string,
    description?: string,
    status: 'active' | 'inactive',
}

export const stations: Station[] = [
    { slug : 'osaka', name: 'Osaka', nameJa: '大阪',  platform: '1', status: 'active' },
    { slug : 'kyoto', name: 'Kyoto', nameJa: '京都', platform: '2', status: 'inactive'},
    { slug : 'kobe', name: 'Kobe', nameJa: '神戸', platform: '3', status: 'inactive'},
    { slug : 'hiroshima', name: 'Hiroshima', nameJa: '広島', platform: '4', status: 'inactive'},
    { slug : 'nagasaki', name: 'Nagasaki', nameJa: '長崎', platform: '5', status: 'inactive'},
    { slug : 'nakasendo', name: 'Nakasendo', nameJa: '中山道', platform: '6', status: 'inactive'},
    { slug : 'tokyo', name: 'Tokyo', nameJa: '東京', platform: '7', status: 'inactive'},
]