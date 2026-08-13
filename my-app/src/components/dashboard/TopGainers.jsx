import { TrendingUp } from '@mui/icons-material';

function TopGainers({ stocks }) {
  const gainers = stocks
    .filter((stock) => stock.positive)
    .sort((a, b) => b.changePercent - a.changePercent)
    .slice(0, 4);

  return (
    <div className="dashboard-card">

      <div className="card-header">

        <div>
          <h3>Top Gainers</h3>
          <span>Best performers today</span>
        </div>

        <TrendingUp className="trend-positive" />

      </div>

      <div className="movers-list">

        {gainers.map((stock) => (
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

              <span className="positive">
                +{stock.changePercent}%
              </span>

            </div>

          </div>
        ))}

      </div>

    </div>
  );
}

export default TopGainers;