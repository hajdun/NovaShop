// src/components/ProductCard.tsx
import { Heart, ShoppingCart, Star, Truck, ShieldCheck } from 'lucide-react'
import { type Product } from '../data/products'
import { Button } from './Button'

export const ProductCard = ({ product }: { product: Product }) => {
    return (
        <article className="group panel flex h-full flex-col overflow-hidden border border-slate-200/80 p-0 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl dark:border-slate-800">
            <div className="relative">
                <div className="flex aspect-[4/3] items-center justify-center bg-gradient-to-br from-slate-50 via-slate-100 to-slate-200 text-6xl dark:from-slate-900 dark:via-slate-800 dark:to-slate-700 sm:text-7xl">
                    <span aria-hidden="true">{product.image}</span>
                </div>

                <div className="absolute left-4 top-4 flex gap-2">
                    <span className="rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-slate-900 shadow-sm backdrop-blur dark:bg-slate-950/90 dark:text-white">
                        {product.category}
                    </span>
                </div>

                <button
                    type="button"
                    aria-label="Kedvencekhez adás"
                    className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-slate-700 shadow-sm backdrop-blur transition hover:scale-105 hover:text-rose-500 dark:bg-slate-950/90 dark:text-slate-200"
                >
                    <Heart className="h-5 w-5" />
                </button>
            </div>

            <div className="flex flex-1 flex-col p-5 sm:p-6">
                <div className="flex items-center justify-between gap-3 text-xs text-slate-500 dark:text-slate-400">
                    <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-1 font-medium dark:bg-slate-800">
                        <Star className="h-3.5 w-3.5 fill-current text-amber-500" />
                        {product.rating}
                    </span>

                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 font-medium text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300">
                        <ShieldCheck className="h-3.5 w-3.5" />
                        Garancia
                    </span>
                </div>

                <h3 className="mt-4 text-lg font-bold leading-snug text-slate-900 dark:text-white sm:text-xl">
                    {product.name}
                </h3>

                <p className="mt-2 flex-1 text-sm leading-6 text-slate-600 dark:text-slate-300">
                    {product.description}
                </p>

                <div className="mt-5 flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <Truck className="h-4 w-4 text-brand-600" />
                    <span>Gyors kiszállítás</span>
                </div>

                <div className="mt-5 flex items-end justify-between gap-4 border-t border-slate-200 pt-5 dark:border-slate-800">
                    <div>
                        <p className="text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">Ár</p>
                        <p className="mt-1 text-2xl font-black text-slate-950 dark:text-white">
                            {product.price.toLocaleString('hu-HU')} Ft
                        </p>
                    </div>

                    <Button className="px-4" aria-label={`${product.name} kosárba`}>
                        <ShoppingCart className="mr-2 h-4 w-4" />
                        Kosárba
                    </Button>
                </div>
            </div>
        </article>
    )
}