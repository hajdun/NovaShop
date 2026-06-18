import { featuredProducts } from '../data/products'
import { ProductCard } from '../components/ProductCard'
import { SectionTitle } from '../components/SectionTitle'

export const ProductsPage = () => {
    return (
        <div className="page-shell py-8 sm:py-10 lg:py-14">
            <section className="panel p-8">
                <SectionTitle
                    title="Népszerű kategóriák"
                    subtitle="A terméklista CSS gridet használ, ezért mobilon 1 oszlopos, tableten 2, nagyobb képernyőn pedig több hasábos elrendezést kap."
                />
                <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
                    {featuredProducts.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            </section>
        </div>
    )
}