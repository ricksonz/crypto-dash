import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import type { CoinDetail } from '../types/coin';

export function CoinDetails() {
  const { id } = useParams();
  const [coin, setCoin] = useState<CoinDetail | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>('');

  const apiKey: string = import.meta.env.VITE_COINGECKO_API_KEY ?? '';

  useEffect(() => {
    async function getCoinDetail() {
      try {
        setLoading(true);
        setError('');

        const url = `https://api.coingecko.com/api/v3/coins/${id}`;

        const headers: Record<string, string> = {};
        if (apiKey) {
          headers['x-cg-demo-api-key'] = apiKey;
        }

        const response = await fetch(url, { headers });

        if (!response.ok) {
          throw new Error('Could not load coin details.');
        }

        const data: CoinDetail = await response.json();
        setCoin(data);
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

    if (id) {
      getCoinDetail();
    }
  }, [apiKey, id]);

  if (loading) {
    return (
      <p className="py-16 text-center text-xs tracking-wide text-zinc-500">
        Loading asset...
      </p>
    );
  }

  if (error || !coin) {
    return (
      <div className="py-16 text-center">
        <p className="mb-4 text-sm text-rose-600 dark:text-rose-400">
          {error || 'Coin not found.'}
        </p>
        <Link
          to="/"
          className="text-xs text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
        >
          ← Back to Markets
        </Link>
      </div>
    );
  }

  const price = coin.market_data.current_price.usd;
  const marketCap = coin.market_data.market_cap.usd;
  const high24h = coin.market_data.high_24h.usd;
  const low24h = coin.market_data.low_24h.usd;
  const change = coin.market_data.price_change_percentage_24h;
  const isPositive = change !== null && change >= 0;

  const cleanDescription = coin.description.en.replace(/<[^>]+>/g, '');

  return (
    <div className="mx-auto max-w-2xl">
      <Link
        to="/"
        className="mb-8 inline-flex items-center gap-1.5 text-xs font-medium text-zinc-500 transition hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white"
      >
        ← Markets
      </Link>

      <div className="rounded-lg border border-zinc-200/90 bg-white p-6 sm:p-8 dark:border-zinc-800/80 dark:bg-zinc-900/40">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-200 pb-6 dark:border-zinc-800/80">
          <div className="flex items-center gap-3.5">
            <img
              src={coin.image.large}
              alt={coin.name}
              className="h-11 w-11 rounded-full"
            />
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-semibold tracking-tight text-zinc-950 dark:text-white">
                  {coin.name}
                </h1>
                <span className="rounded bg-zinc-100 px-1.5 py-0.5 font-mono text-[11px] text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400">
                  #{coin.market_cap_rank}
                </span>
              </div>
              <span className="text-xs font-medium tracking-wider text-zinc-500">
                {coin.symbol.toUpperCase()}
              </span>
            </div>
          </div>

          <div className="text-left sm:text-right">
            <p className="text-2xl font-semibold tracking-tight text-zinc-950 tabular-nums dark:text-white">
              ${price.toLocaleString()}
            </p>
            {change !== null && (
              <p
                className={`mt-0.5 font-mono text-xs font-medium tabular-nums ${
                  isPositive
                    ? 'text-emerald-600 dark:text-emerald-400'
                    : 'text-rose-600 dark:text-rose-400'
                }`}
              >
                {isPositive ? '+' : ''}
                {change.toFixed(2)}% (24h)
              </p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 divide-y divide-zinc-200 border-b border-zinc-200 sm:grid-cols-3 sm:divide-x sm:divide-y-0 dark:divide-zinc-800/80 dark:border-zinc-800/80">
          <div className="py-4 sm:pr-4">
            <p className="text-xs text-zinc-500">Market Cap</p>
            <p className="mt-1 font-mono text-sm font-medium text-zinc-800 tabular-nums dark:text-zinc-200">
              ${marketCap.toLocaleString()}
            </p>
          </div>
          <div className="py-4 sm:px-4">
            <p className="text-xs text-zinc-500">24h High</p>
            <p className="mt-1 font-mono text-sm font-medium text-zinc-800 tabular-nums dark:text-zinc-200">
              ${high24h.toLocaleString()}
            </p>
          </div>
          <div className="py-4 sm:pl-4">
            <p className="text-xs text-zinc-500">24h Low</p>
            <p className="mt-1 font-mono text-sm font-medium text-zinc-800 tabular-nums dark:text-zinc-200">
              ${low24h.toLocaleString()}
            </p>
          </div>
        </div>

        {cleanDescription && (
          <div className="pt-6">
            <h2 className="mb-2 text-xs font-medium tracking-wider text-zinc-500 uppercase">
              Overview
            </h2>
            <p className="line-clamp-6 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              {cleanDescription}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}