import { useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Home } from './pages/Home';
import { CoinDetails } from './pages/CoinDetails';

export default function App() {
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem('theme');
    return saved ? saved === 'dark' : true;
  });

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  return (
    <BrowserRouter>
      <main className="min-h-screen bg-zinc-50 px-6 py-10 text-zinc-900 antialiased transition-colors dark:bg-zinc-950 dark:text-zinc-100">
        <div className="mx-auto max-w-5xl">
          <div className="mb-6 flex justify-end">
            <button
              type="button"
              onClick={() => setDarkMode(!darkMode)}
              aria-label="Toggle theme"
              className="inline-flex items-center gap-2 rounded-md border border-zinc-200 bg-white px-3 py-1.5 text-xs font-medium text-zinc-700 transition hover:border-zinc-300 hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-900/60 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:text-white"
            >
              <span
                className={`h-2 w-2 rounded-full ${
                  darkMode ? 'bg-emerald-400' : 'bg-zinc-900'
                }`}
              />
              {darkMode ? 'Dark' : 'Light'}
            </button>
          </div>

          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/coin/:id" element={<CoinDetails />} />
          </Routes>
        </div>
      </main>
    </BrowserRouter>
  );
}