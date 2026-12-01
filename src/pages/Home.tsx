import { useEffect, useState } from 'react';
import type { Coin } from '../types/coin';
import { CoinCard } from '../components/CoinCard';

export function Home() {
  const [coins, setCoins] = useState<Coin[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>('');
  const [search, setSearch] = useState<string>('');
  const [sortBy, setSortBy] = useState<string>('market_cap');
  const [page, setPage] = useState<number>(1);

  const apiKey: string = import.meta.env.VITE_COINGECKO_API_KEY ?? '';

  useEffect(() => {
    async function getCoins() {
      try {
        setLoading(true);
        setError('');

        const url = `https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=6&page=${page}`;

        const headers: Record<string, string> = {};
        if (apiKey) {
          headers['x-cg-demo-api-key'] = apiKey;
        }

        const response = await fetch(url, { headers });

        if (!response.ok) {
          throw new Error('Could not load coins. Try again in a bit.');
        }

        const data: Coin[] = await response.json();
        setCoins(data);
      } catch (err) {
        if (err instanceof Error) {
          setError(err.message);
        } else {
          setError('Something went wrong.');
        }
      } finally {
        setLoading(false);
      }
    }

    getCoins();
  }, [apiKey, page]);

  const filteredCoins = coins.filter((coin) => {
    const query = search.toLowerCase();
    return (
      coin.name.toLowerCase().includes(query) ||
      coin.symbol.toLowerCase().includes(query)
    );
  });

  const sortedCoins = [...filteredCoins].sort((a, b) => {
    if (sortBy === 'price_desc') {
      return b.current_price - a.current_price;
    }
    if (sortBy === 'price_asc') {
      return a.current_price - b.current_price;
    }
    if (sortBy === 'change_desc') {
      const changeA = a.price_change_percentage_24h ?? -999;
      const changeB = b.price_change_percentage_24h ?? -999;
      return changeB - changeA;
    }
    return a.market_cap_rank - b.market_cap_rank;
  });

  return (
    <div>
      <header className="mb-10 flex flex-col justify-between gap-4 border-b border-zinc-200 pb-6 sm:flex-row sm:items-end dark:border-zinc-800/80">
        <div>
          <h1 className="text-xl font-semibold tracking-tight text-zinc-950 dark:text-white">
            Markets
          </h1>
          <p className="mt-1 text-xs text-zinc-500">
            Live cryptocurrency prices and 24h performance
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <input
            type="text"
            placeholder="Filter by name or ticker..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-md border border-zinc-200 bg-white px-3 py-1.5 text-sm text-zinc-900 placeholder-zinc-400 transition focus:border-zinc-400 focus:outline-none sm:w-56 dark:border-zinc-800 dark:bg-zinc-900/60 dark:text-zinc-100 dark:placeholder-zinc-500 dark:focus:border-zinc-600"
          />

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="rounded-md border border-zinc-200 bg-white px-3 py-1.5 text-sm text-zinc-700 transition focus:border-zinc-400 focus:outline-none dark:border-zinc-800 dark:bg-zinc-900/60 dark:text-zinc-300 dark:focus:border-zinc-600"
          >
            <option value="market_cap">Market Cap</option>
            <option value="price_desc">Price: High to Low</option>
            <option value="price_asc">Price: Low to High</option>
            <option value="change_desc">Top Gainers (24h)</option>
          </select>
        </div>
      </header>

      {loading && (
        <p className="py-16 text-center text-xs tracking-wide text-zinc-500">
          Loading market data...
        </p>
      )}
      {error && (
        <p className="py-16 text-center text-sm text-rose-600 dark:text-rose-400">
          {error}
        </p>
      )}

      {!loading && !error && (
        <>
          <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {sortedCoins.map((coin) => (
              <CoinCard key={coin.id} coin={coin} />
            ))}
          </section>

          <footer className="mt-10 flex items-center justify-between border-t border-zinc-200 pt-6 dark:border-zinc-800/80">
            <span className="font-mono text-xs text-zinc-500">
              Page {page}
            </span>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setPage(page - 1)}
                disabled={page === 1}
                className="rounded-md border border-zinc-200 bg-white px-3.5 py-1.5 text-xs font-medium text-zinc-700 transition hover:border-zinc-300 hover:text-zinc-950 disabled:cursor-not-allowed disabled:opacity-35 dark:border-zinc-800 dark:bg-zinc-900/50 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:text-white"
              >
                Previous
              </button>
              <button
                onClick={() => setPage(page + 1)}
                disabled={coins.length < 7}
                className="rounded-md border border-zinc-200 bg-white px-3.5 py-1.5 text-xs font-medium text-zinc-700 transition hover:border-zinc-300 hover:text-zinc-950 disabled:cursor-not-allowed disabled:opacity-35 dark:border-zinc-800 dark:bg-zinc-900/50 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:text-white"
              >
                Next
              </button>
            </div>
          </footer>
        </>
      )}
    </div>
  );
}