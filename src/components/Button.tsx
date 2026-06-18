import { type ButtonHTMLAttributes, type PropsWithChildren } from 'react'
import clsx from 'clsx'

type ButtonProps = PropsWithChildren<
    ButtonHTMLAttributes<HTMLButtonElement> & {
        variant?: 'primary' | 'secondary' | 'ghost'
        fullWidth?: boolean
    }
>

export const Button = ({
    children,
    className,
    variant = 'primary',
    fullWidth,
    ...props
}: ButtonProps) => {
    return (
        <button
            className={clsx(
                'inline-flex min-h-11 items-center justify-center rounded-2xl px-4 py-3 text-sm font-semibold transition-transform duration-200 hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2 dark:focus:ring-offset-slate-950',
                {
                    'bg-brand-600 text-white hover:bg-brand-700': variant === 'primary',
                    'bg-slate-900 text-white hover:bg-slate-700 dark:bg-slate-100 dark:text-slate-950 dark:hover:bg-white': variant === 'secondary',
                    'bg-transparent text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800': variant === 'ghost',
                    'w-full': fullWidth,
                },
                className,
            )}
            {...props}
        >
            {children}
        </button>
    )
}