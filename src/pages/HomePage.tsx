import { ArrowRight, BadgePercent, Truck, ShieldCheck } from 'lucide-react'
import { Link } from 'react-router-dom'
import { featuredProducts } from '../data/products'
import { ProductCard } from '../components/ProductCard'
import { SectionTitle } from '../components/SectionTitle'
import { Button } from '../components/Button'


const benefits = [
    { icon: Truck, title: 'Gyors szállítás', text: 'Országos kiszállítás, kiemelt csomagpont opcióval.' },
    { icon: ShieldCheck, title: 'Megbízható garancia', text: 'Egyszerű ügyintézés és átlátható vásárlási folyamat.' },
    { icon: BadgePercent, title: 'Heti ajánlatok', text: 'Tech és sport termékek kedvező csomagokban.' },
]

export const HomePage = () => {
    return (
        <div className="page-shell py-8 sm:py-10 lg:py-14">
            <section className="grid items-center gap-6 lg:grid-cols-[1.15fr_0.85fr]">
                <div className="panel p-8 sm:p-10">
                    <span className="inline-flex rounded-full bg-brand-100 px-3 py-1 text-xs font-bold uppercase tracking-[0.2em] text-brand-700 dark:bg-brand-500/10 dark:text-brand-100">
                        Modern webshop demo
                    </span>
                    <h1 className="mt-6 max-w-2xl text-4xl font-black leading-tight text-slate-950 dark:text-white sm:text-5xl">
                        eMAG hangulatú, modern webshop Reacttel és Tailwinddel.
                    </h1>
                    <p className="mt-5 max-w-2xl text-base leading-7 text-slate-600 dark:text-slate-300">
                        A NovaMarket egy 3 oldalas demóáruház, ahol van kezdőlap, terméklista és kapcsolat oldal, reszponzív navigációval, újrahasználható komponensekkel és váltható világos-sötét témával.
                    </p>
                    <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                        <Link to="/products">
                            <Button>
                                Termékek megnyitása
                                <ArrowRight className="ml-2 h-4 w-4" />
                            </Button>
                        </Link>
                        <Link to="/contact">
                            <Button variant="ghost">Kapcsolat és ajánlatkérés</Button>
                        </Link>
                    </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
                    {benefits.map((item) => {
                        const Icon = item.icon
                        return (
                            <div key={item.title} className="panel p-6">
                                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-100 text-brand-700 dark:bg-brand-500/10 dark:text-brand-100">
                                    <Icon className="h-6 w-6" />
                                </div>
                                <h2 className="mt-4 text-lg font-bold text-slate-900 dark:text-white">{item.title}</h2>
                                <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{item.text}</p>
                            </div>
                        )
                    })}
                </div>
            </section>

            <section className="mt-10 space-y-6">
                <SectionTitle title="Kiemelt ajánlatok" subtitle="A termékkártya egy újrahasználható komponens, ezért ugyanazzal a nézettel jelenik meg minden kiemelt cikk." />
                <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
                    {featuredProducts.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            </section>
        </div>
    )
}