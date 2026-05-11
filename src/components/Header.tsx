import { Sun, Moon } from 'lucide-react'


type HeaderProps = {
    theme: 'light' | 'dark',
    toggleTheme: () => void,
}

export function Header({theme, toggleTheme} : HeaderProps) {

    return (
        <div className='flex justify-between items-center p-4 bg-white dark:bg-gray-800 shadow-sm'>
            <h1 className='text-xl font-bold'>MYEN</h1>
            <button className='p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700' onClick={toggleTheme}>{theme === 'dark' ? <Sun /> : <Moon />}</button>
        </div>
    )
}