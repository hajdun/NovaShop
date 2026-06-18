import { Moon, Sun } from 'lucide-react'
import { Button } from './Button'

export const ThemeToggle = ({ theme, onToggle }: { theme: 'light' | 'dark'; onToggle: () => void }) => {
    return (
        <Button variant="ghost" onClick={onToggle} aria-label="Téma váltása" className="px-3">
            {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
        </Button>
    )
}