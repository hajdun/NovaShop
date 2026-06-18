import { featuredProducts } from '../data/products'
import { ProductCard } from '../components/ProductCard'
import { SectionTitle } from '../components/SectionTitle'
import { CategoryCard } from '../components/CategoryCard'
import { useMemo, useState } from 'react'


const categories = [
    { name: 'Laptop', imgSrc: '/src/assets/laptop_category.png' },
    { name: 'Audio', imgSrc: '/src/assets/audio_category.png' },
    { name: 'Sport', imgSrc: '/src/assets/sport_category.png' },
    { name: 'Monitor', imgSrc: '/src/assets/monitor_category.png' },
]

export const HomePage = () => {

    const [index, setIndex] = useState(0)
    const visibleCategories = useMemo(() => {
        const items = []
        for (let i = 0; i < Math.min(4, categories.length); i += 1) {
            items.push(categories[(index + i) % categories.length])
        }
        return items
    }, [index])


    return (
        <div className="">


            <section className="mt-12">
                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    {categories.map((category) => (
                        <CategoryCard categoryName={category.name} categoryImageSrc={category.imgSrc} />
                    ))}
                </div>
            </section>


            <div className="page-shell">


                <section className="mt-12 space-y-6">
                    <SectionTitle
                        title="Kiemelt ajánlatok"
                        subtitle="A termékkártya egy újrahasználható komponens, ezért ugyanazzal a nézettel jelenik meg minden kiemelt cikk."
                    />
                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                        {featuredProducts.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                </section>
            </div>
        </div>
    )
}