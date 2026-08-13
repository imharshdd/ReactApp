import { StarBorder, TrendingUp, TrendingDown } from '@mui/icons-material';
import { useTrading } from '../../context/TradingContext';

function Watchlist({ stocks }) {
  const watchlist = stocks.slice(0, 5);

  return (
    <div className="dashboard-card watchlist-card">

      <div className="card-header">

        <div>
          <h3>My Watchlist</h3>
          <span>Stocks you're following</span>
        </div>

        <button className="view-all-button">
          View all
        </button>

      </div>

      <div className="watchlist">

        {watchlist.map((stock) => {

          const TrendIcon = stock.positive
            ? TrendingUp
            : TrendingDown;

          return (
            <div
              className="watchlist-row"
              key={stock.symbol}
            >

              <div className="watchlist-stock">

                <div className="stock-logo">
                  {stock.symbol.substring(0, 2)}
                </div>

                <div>
                  <strong>
                    {stock.symbol}
                  </strong>

                  <span>
                    {stock.name}
                  </span>
                </div>

              </div>

              <div className="watchlist-price">

                <strong>
                  ₹{stock.price.toLocaleString('en-IN')}
                </strong>

                <span
                  className={
                    stock.positive
                      ? 'positive'
                      : 'negative'
                  }
                >
                  <TrendIcon />
                  {stock.changePercent > 0 ? '+' : ''}
                  {stock.changePercent}%
                </span>

              </div>

              <button className="star-button">
                <StarBorder />
              </button>

            </div>
          );
        })}

      </div>

    </div>
  );
}

export default Watchlist;