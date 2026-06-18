import { Menu, Search, ShoppingBag, X, Truck, RotateCcw, ShieldCheck } from 'lucide-react'
import { NavLink, Outlet } from 'react-router-dom'
import { useState } from 'react'
import { ThemeToggle } from '../components/ThemeToggle'
import { Button } from '../components/Button'

const links = [
    { to: '/', label: 'Főoldal' },
    { to: '/products', label: 'Termékek' },
    { to: '/contact', label: 'Kapcsolat' },
]

const trustItems = [
    { icon: Truck, text: 'Gyors szállítás' },
    { icon: RotateCcw, text: 'Egyszerű visszaküldés' },
    { icon: ShieldCheck, text: 'Biztonságos vásárlás' },
]

export const MainLayout = ({ theme, onToggleTheme }: { theme: 'light' | 'dark'; onToggleTheme: () => void }) => {
    const [open, setOpen] = useState(false)

    return (
        <div className="min-h-screen bg-hero">
            <header className="sticky top-0 z-30 border-b border-slate-200/70 bg-white/85 backdrop-blur dark:border-slate-800 dark:bg-slate-950/85">
                <div className="border-b border-slate-200/60 bg-slate-50/90 dark:border-slate-800 dark:bg-slate-900/70">
                    <div className="page-shell flex flex-wrap items-center justify-between gap-3 py-2 text-xs text-slate-600 dark:text-slate-300">
                        <div className="flex flex-wrap items-center gap-4">
                            {trustItems.map((item) => {
                                const Icon = item.icon
                                return (
                                    <div key={item.text} className="flex items-center gap-1.5">
                                        <Icon className="h-3.5 w-3.5 text-brand-600" />
                                        <span>{item.text}</span>
                                    </div>
                                )
                            })}
                        </div>
                        <p className="hidden sm:block">REI-szerű, nyugodt vásárlási élmény mobilon is</p>
                    </div>
                </div>

                <div className="page-shell flex items-center justify-between gap-4 py-4">
                    <NavLink to="/" className="flex items-center gap-3 text-lg font-black text-slate-900 dark:text-white">
                        <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-brand-600 text-white shadow-lg shadow-brand-500/20">
                            <ShoppingBag className="h-5 w-5" />
                        </span>
                        NovaMarket
                    </NavLink>

                    <nav className="hidden items-center gap-2 md:flex">
                        {links.map((link) => (
                            <NavLink
                                key={link.to}
                                to={link.to}
                                className={({ isActive }) =>
                                    `rounded-xl px-4 py-2 text-sm font-medium transition-colors ${isActive ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-950' : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'}`
                                }
                            >
                                {link.label}
                            </NavLink>
                        ))}
                    </nav>

                    <div className="flex items-center gap-2">
                        <Button variant="ghost" className="hidden lg:inline-flex px-3" aria-label="Keresés">
                            <Search className="h-5 w-5" />
                        </Button>
                        <ThemeToggle theme={theme} onToggle={onToggleTheme} />
                        <Button variant="secondary" className="hidden sm:inline-flex">Akciók</Button>
                        <Button variant="ghost" className="md:hidden px-3" onClick={() => setOpen((value) => !value)} aria-label="Menü megnyitása">
                            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                        </Button>
                    </div>
                </div>

                {open && (
                    <div className="page-shell pb-4 md:hidden">
                        <div className="panel overflow-hidden p-2">
                            <div className="border-b border-slate-200/70 px-4 py-3 dark:border-slate-800">
                                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-600">Kategóriák</p>
                                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Gyors belépés a fő oldalakhoz</p>
                            </div>
                            <div className="flex flex-col p-2">
                                {links.map((link) => (
                                    <NavLink
                                        key={link.to}
                                        to={link.to}
                                        onClick={() => setOpen(false)}
                                        className={({ isActive }) =>
                                            `rounded-xl px-4 py-3 text-sm font-medium ${isActive ? 'bg-brand-600 text-white' : 'text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800'}`
                                        }
                                    >
                                        {link.label}
                                    </NavLink>
                                ))}
                            </div>
                        </div>
                    </div>
                )}
            </header>

            <main>
                <Outlet />
            </main>
        </div>
    )
}