import { type ReactNode } from 'react'

export const SectionTitle = ({ title, subtitle, action }: { title: string; subtitle: string; action?: ReactNode }) => {
    return (
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-600">NovaMarket</p>
                <h2 className="mt-2 text-2xl font-bold text-slate-900 dark:text-white">{title}</h2>
                <p className="mt-2 max-w-2xl text-sm text-slate-600 dark:text-slate-300">{subtitle}</p>
            </div>
            {action}
        </div>
    )
}