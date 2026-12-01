import { Link } from 'react-router-dom';
import type { Coin } from '../types/coin';

interface CoinCardProps {
  coin: Coin;
}

export function CoinCard({ coin }: CoinCardProps) {
  const change = coin.price_change_percentage_24h;
  const isPositive = change !== null && change >= 0;

  return (
    <Link
      to={`/coin/${coin.id}`}
      className="group flex flex-col justify-between rounded-lg border border-zinc-200/90 bg-white p-5 transition-colors hover:border-zinc-300 hover:bg-zinc-50/80 dark:border-zinc-800/80 dark:bg-zinc-900/40 dark:hover:border-zinc-700 dark:hover:bg-zinc-900/80"
    >
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <img
            src={coin.image}
            alt={coin.name}
            className="h-8 w-8 rounded-full"
          />
          <div>
            <h3 className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
              {coin.name}
            </h3>
            <span className="text-xs font-medium tracking-wider text-zinc-500">
              {coin.symbol.toUpperCase()}
            </span>
          </div>
        </div>
        <span className="font-mono text-xs text-zinc-400 dark:text-zinc-500">
          #{coin.market_cap_rank}
        </span>
      </div>

      <div className="my-6 flex items-baseline justify-between">
        <p className="text-2xl font-semibold tracking-tight text-zinc-950 tabular-nums dark:text-white">
          ${coin.current_price.toLocaleString()}
        </p>

        {change === null ? (
          <span className="text-xs text-zinc-400">—</span>
        ) : (
          <span
            className={`font-mono text-xs font-medium tabular-nums ${
              isPositive
                ? 'text-emerald-600 dark:text-emerald-400'
                : 'text-rose-600 dark:text-rose-400'
            }`}
          >
            {isPositive ? '+' : ''}
            {change.toFixed(2)}%
          </span>
        )}
      </div>

      <div className="flex items-center justify-between border-t border-zinc-100 pt-3 text-xs text-zinc-500 dark:border-zinc-800/80">
        <span>Market Cap</span>
        <span className="font-mono text-zinc-700 tabular-nums dark:text-zinc-400">
          ${coin.market_cap.toLocaleString()}
        </span>
      </div>
    </Link>
  );
}