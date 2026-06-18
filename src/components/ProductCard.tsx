import { ShoppingCart, Star } from 'lucide-react'
import { type Product } from '../data/products'
import { Button } from './Button'

export const ProductCard = ({ product }: { product: Product }) => {
    return (
        <article className="panel flex h-full flex-col p-5">
            <div className="flex h-24 items-center justify-center rounded-2xl bg-slate-100 text-5xl dark:bg-slate-800">
                <span aria-hidden="true">{product.image}</span>
            </div>
            <div className="mt-5 flex items-center justify-between gap-3 text-xs text-slate-500 dark:text-slate-400">
                <span>{product.category}</span>
                <span className="inline-flex items-center gap-1 font-semibold text-amber-500">
                    <Star className="h-4 w-4 fill-current" />
                    {product.rating}
                </span>
            </div>
            <h3 className="mt-3 text-lg font-bold text-slate-900 dark:text-white">{product.name}</h3>
            <p className="mt-2 flex-1 text-sm leading-6 text-slate-600 dark:text-slate-300">{product.description}</p>
            <div className="mt-5 flex items-center justify-between gap-3">
                <p className="text-xl font-extrabold text-slate-900 dark:text-white">{product.price.toLocaleString('hu-HU')} Ft</p>
                <Button>
                    <ShoppingCart className="mr-2 h-4 w-4" />
                    Kosárba
                </Button>
            </div>
        </article>
    )
}