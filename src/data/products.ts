export type Product = {
    id: number
    name: string
    price: number
    category: string
    description: string
    rating: number
    image: string
}

export const featuredProducts: Product[] = [
    {
        id: 1,
        name: 'NovaBook Air 14',
        price: 349990,
        category: 'Laptop',
        description: 'Könnyű, vékony laptop mindennapi munkára és tanulásra.',
        rating: 4.8,
        image: '💻',
    },
    {
        id: 2,
        name: 'PulseBuds Pro',
        price: 29990,
        category: 'Audio',
        description: 'Aktív zajszűrés és egész napos kényelem sporthoz és utazáshoz.',
        rating: 4.6,
        image: '🎧',
    },
    {
        id: 3,
        name: 'FitHome Starter Kit',
        price: 45990,
        category: 'Sport',
        description: 'Otthoni edzéscsomag gumiszalaggal, súlyzóval és matraccal.',
        rating: 4.9,
        image: '🏋️',
    },
    {
        id: 4,
        name: 'PixelView 27 4K',
        price: 119990,
        category: 'Monitor',
        description: 'Éles 4K kijelző fejlesztéshez, filmhez és kreatív munkához.',
        rating: 4.7,
        image: '🖥️',
    },
]