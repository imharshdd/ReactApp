import { TrendingDown } from '@mui/icons-material';

function TopLosers({ stocks }) {
  const losers = stocks
    .filter((stock) => !stock.positive)
    .sort((a, b) => a.changePercent - b.changePercent)
    .slice(0, 4);

  return (
    <div className="dashboard-card">

      <div className="card-header">

        <div>
          <h3>Top Losers</h3>
          <span>Weakest performers today</span>
        </div>

        <TrendingDown className="trend-negative" />

      </div>

      <div className="movers-list">

        {losers.map((stock) => (
          <div
            className="mover-row"
            key={stock.symbol}
          >

            <div className="mover-stock">

              <div className="stock-logo small">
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

            <div className="mover-price">

              <strong>
                ₹{stock.price.toLocaleString('en-IN')}
              </strong>

              <span className="negative">
                {stock.changePercent}%
              </span>

            </div>

          </div>
        ))}

      </div>

    </div>
  );
}

export default TopLosers;