import {
  Star,
  StarBorder,
  TrendingUp,
  TrendingDown,
  ArrowForward,
} from '@mui/icons-material';

import { useState } from 'react';

function StockTable({ stocks, onStockSelect }) {
  const [watchlist, setWatchlist] = useState([
    'RELIANCE',
    'INFY',
    'AAPL',
  ]);

  const toggleWatchlist = (symbol) => {
    setWatchlist((current) => {
      if (current.includes(symbol)) {
        return current.filter(
          (item) => item !== symbol
        );
      }

      return [...current, symbol];
    });
  };

  return (
    <div className="stocks-table-container">

      <table className="stocks-table">

        <thead>

          <tr>

            <th className="star-column"></th>

            <th>Stock</th>

            <th>Exchange</th>

            <th>Price</th>

            <th>Change</th>

            <th>Change %</th>

            <th>Volume</th>

            <th>Market Cap</th>

            <th></th>

          </tr>

        </thead>

        <tbody>

          {stocks.map((stock) => {

            const isWatchlisted =
              watchlist.includes(stock.symbol);

            const TrendIcon = stock.positive
              ? TrendingUp
              : TrendingDown;

            return (
              <tr key={`${stock.exchange}-${stock.symbol}`}>

                <td className="star-column">

                  <button
                    className="table-star-button"
                    onClick={() =>
                      toggleWatchlist(stock.symbol)
                    }
                  >
                    {isWatchlisted ? (
                      <Star className="star-filled" />
                    ) : (
                      <StarBorder />
                    )}
                  </button>

                </td>

                <td>

                  <div className="table-stock">

                    <div className="table-stock-logo">
                      {stock.symbol.substring(0, 2)}
                    </div>

                    <div className="table-stock-info">

                      <strong>
                        {stock.symbol}
                      </strong>

                      <span>
                        {stock.name}
                      </span>

                    </div>

                  </div>

                </td>

                <td>

                  <span className="exchange-badge">
                    {stock.exchange}
                  </span>

                </td>

                <td>

                  <strong className="table-price">
                    {stock.exchange === 'US'
                      ? '$'
                      : '₹'}

                    {stock.price.toLocaleString(
                      'en-IN',
                      {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      }
                    )}
                  </strong>

                </td>

                <td>

                  <span
                    className={
                      stock.positive
                        ? 'table-positive'
                        : 'table-negative'
                    }
                  >
                    {stock.positive ? '+' : ''}
                    {stock.change.toFixed(2)}
                  </span>

                </td>

                <td>

                  <div
                    className={
                      stock.positive
                        ? 'change-cell positive'
                        : 'change-cell negative'
                    }
                  >

                    <TrendIcon />

                    {stock.positive ? '+' : ''}
                    {stock.changePercent.toFixed(2)}%

                  </div>

                </td>

                <td className="secondary-value">
                  {stock.volume}
                </td>

                <td className="secondary-value">
                  {stock.marketCap}
                </td>

                <td>

                  <button
                    className="stock-details-button"
                    onClick={() =>
                      onStockSelect(stock)
                    }
                  >
                    <ArrowForward />
                  </button>

                </td>

              </tr>
            );
          })}

        </tbody>

      </table>

      {stocks.length === 0 && (
        <div className="empty-stocks">
          <h3>No stocks found</h3>

          <p>
            Try changing your search or market filter.
          </p>
        </div>
      )}

    </div>
  );
}

export default StockTable;