import { Search } from 'lucide-react'
import { Link } from 'react-router-dom'

type CategoryCardProps = {
    categoryName: string
    categoryImageSrc: string
    categoryLink?: string
    overlayTitle?: string
    overlayBody?: string
    ctaLabel?: string
}

export const CategoryCard = ({
    categoryName,
    categoryImageSrc,
    categoryLink = '/products',
    overlayTitle,
    overlayBody,
    ctaLabel = 'Shop category',
}: CategoryCardProps) => {
    return (
        <Link
            to={categoryLink}
            className="group overflow-hidden rounded-3xl border border-slate-200/80 bg-[#F4F2ED] shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-xl dark:border-slate-800 dark:bg-slate-900"
        >
            <div className="flex h-full flex-col">
                <div className="relative aspect-[4/3] overflow-hidden bg-[#F4F2ED]">
                    <img
                        src={categoryImageSrc}
                        alt={categoryName}
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />
                </div>

                <div
                    className="flex flex-1 flex-col gap-3 p-5 sm:p-6"
                    style={{
                        ['--palette-eyebrow-color' as any]: '#4b4a48',
                        ['--palette-heading-color' as any]: '#4b4a48',
                        ['--palette-subheading-color' as any]: '#4b4a48',
                        ['--palette-body-color' as any]: '#4b4a48',
                        ['--palette-inline-link-color' as any]: '#406eb5',
                        ['--palette-accent-text-color' as any]: '#1f513f',
                        ['--palette-alt-link-color' as any]: '#406eb5',
                        ['--palette-background-color' as any]: '#F4F2ED',
                        ['--palette-background-hover-color' as any]: '#F4F2ED',
                    }}
                >
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-600">Shop by category</p>
                    <h3 className="text-xl font-black leading-tight text-slate-900 dark:text-white">{categoryName}</h3>

                    {(overlayTitle || overlayBody) && (
                        <div className="space-y-1">
                            {overlayTitle && <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">{overlayTitle}</p>}
                            {overlayBody && <p className="text-sm leading-6 text-slate-600 dark:text-slate-300">{overlayBody}</p>}
                        </div>
                    )}

                    <div className="mt-auto flex items-center justify-between gap-3 pt-2">
                        <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">{ctaLabel}</span>
                        <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-slate-700 shadow-sm transition group-hover:bg-brand-600 group-hover:text-white dark:bg-slate-950 dark:text-slate-200">
                            <Search className="h-4 w-4" />
                        </span>
                    </div>
                </div>
            </div>
        </Link>
    )
}