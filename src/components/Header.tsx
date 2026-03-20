import logo from "../pics/icon.jpg";
import { Sun, Moon } from 'lucide-react';

interface HeaderProps {
  isDarkMode: boolean;
  setIsDarkMode: (val: boolean) => void;
}

export default function Header({ isDarkMode, setIsDarkMode }: HeaderProps) {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 dark:bg-slate-900/95 backdrop-blur-sm shadow-sm transition-all duration-300">
      <nav className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          
          {/* LOGO */}
          <div
            className="flex items-center gap-3 cursor-pointer"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <img
              src={logo}
              alt="logo"
              className="w-10 h-10 object-contain"
            />
            <span className="text-2xl font-light tracking-wide text-slate-800 dark:text-white">
              moonlightphotography231
            </span>
          </div>

          {/* NAVIGATION */}
          <ul className="hidden md:flex items-center gap-8 text-sm font-light tracking-wide">
            <li>
              <button
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="text-slate-600 hover:text-neon-purple dark:text-slate-300 dark:hover:text-neon-purple transition-colors"
              >
                Home
              </button>
            </li>
            <li>
              <button
                onClick={() => scrollToSection('gallery')}
                className="text-slate-600 hover:text-neon-purple dark:text-slate-300 dark:hover:text-neon-purple transition-colors"
              >
                Gallery
              </button>
            </li>
            <li>
              <button
                onClick={() => scrollToSection('about')}
                className="text-slate-600 hover:text-neon-purple dark:text-slate-300 dark:hover:text-neon-purple transition-colors"
              >
                About
              </button>
            </li>
            <li>
              <button
                onClick={() => scrollToSection('contact')}
                className="text-slate-600 hover:text-neon-purple dark:text-slate-300 dark:hover:text-neon-purple transition-colors"
              >
                Contact
              </button>
            </li>
          </ul>

          {/* THEME TOGGLE (Mobile & Desktop) */}
          <button
            onClick={() => setIsDarkMode(!isDarkMode)}
            className="ml-auto md:ml-8 p-2 rounded-full text-slate-600 hover:text-neon-purple dark:text-slate-300 dark:hover:text-neon-purple transition-colors"
            aria-label="Toggle Dark Mode"
          >
            {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>


        </div>
      </nav>
    </header>
  );
}