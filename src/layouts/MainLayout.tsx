import { Menu, ShoppingBag, X } from 'lucide-react'
import { NavLink, Outlet } from 'react-router-dom'
import { useState } from 'react'
import { ThemeToggle } from '../components/ThemeToggle'
import { Button } from '../components/Button'

const links = [
    { to: '/', label: 'Főoldal' },
    { to: '/products', label: 'Termékek' },
    { to: '/contact', label: 'Kapcsolat' },
]

export const MainLayout = ({ theme, onToggleTheme }: { theme: 'light' | 'dark'; onToggleTheme: () => void }) => {
    const [open, setOpen] = useState(false)

    return (
        <div className="min-h-screen bg-hero">
            <header className="sticky top-0 z-30 border-b border-slate-200/70 bg-white/80 backdrop-blur dark:border-slate-800 dark:bg-slate-950/80">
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
                                    `rounded-xl px-4 py-2 text-sm font-medium ${isActive ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-950' : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'}`
                                }
                            >
                                {link.label}
                            </NavLink>
                        ))}
                    </nav>

                    <div className="flex items-center gap-2">
                        <ThemeToggle theme={theme} onToggle={onToggleTheme} />
                        <Button variant="secondary" className="hidden sm:inline-flex">Akciók</Button>
                        <Button variant="ghost" className="md:hidden px-3" onClick={() => setOpen((value) => !value)} aria-label="Menü megnyitása">
                            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                        </Button>
                    </div>
                </div>

                {open && (
                    <div className="page-shell pb-4 md:hidden">
                        <div className="panel flex flex-col p-2">
                            {links.map((link) => (
                                <NavLink
                                    key={link.to}
                                    to={link.to}
                                    onClick={() => setOpen(false)}
                                    className={({ isActive }) =>
                                        `rounded-xl px-4 py-3 text-sm font-medium ${isActive ? 'bg-brand-600 text-white' : 'text-slate-700 dark:text-slate-200'}`
                                    }
                                >
                                    {link.label}
                                </NavLink>
                            ))}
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