import {
  TrendingUp,
  TrendingDown,
} from '@mui/icons-material';

function HoldingsTable({ holdings }) {

  const formatCurrency = (value) => {
    return `₹${value.toLocaleString('en-IN', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;
  };

  return (
    <div className="holdings-table-container">

      <table className="holdings-table">

        <thead>

          <tr>
            <th>Stock</th>
            <th>Qty</th>
            <th>Avg. Price</th>
            <th>LTP</th>
            <th>Invested</th>
            <th>Current Value</th>
            <th>P&L</th>
            <th>Day Change</th>
          </tr>

        </thead>

        <tbody>

          {holdings.map((holding) => {

            const profitable =
              holding.pnl >= 0;

            const dayPositive =
              holding.dayChange >= 0;

            return (
              <tr key={holding.symbol}>

                <td>

                  <div className="holding-stock">

                    <div className="holding-logo">
                      {holding.symbol.substring(0, 2)}
                    </div>

                    <div className="holding-info">

                      <strong>
                        {holding.symbol}
                      </strong>

                      <span>
                        {holding.name}
                      </span>

                    </div>

                  </div>

                </td>

                <td>
                  {holding.quantity}
                </td>

                <td>
                  {formatCurrency(
                    holding.avgPrice
                  )}
                </td>

                <td>

                  <strong>
                    {formatCurrency(
                      holding.currentPrice
                    )}
                  </strong>

                </td>

                <td>
                  {formatCurrency(
                    holding.investedValue
                  )}
                </td>

                <td>
                  {formatCurrency(
                    holding.currentValue
                  )}
                </td>

                <td>

                  <div
                    className={
                      profitable
                        ? 'portfolio-pnl positive'
                        : 'portfolio-pnl negative'
                    }
                  >

                    {profitable ? (
                      <TrendingUp />
                    ) : (
                      <TrendingDown />
                    )}

                    <div>

                      <strong>
                        {profitable ? '+' : ''}
                        {formatCurrency(
                          holding.pnl
                        )}
                      </strong>

                      <span>
                        {profitable ? '+' : ''}
                        {holding.pnlPercent.toFixed(2)}%
                      </span>

                    </div>

                  </div>

                </td>

                <td>

                  <span
                    className={
                      dayPositive
                        ? 'day-change positive'
                        : 'day-change negative'
                    }
                  >
                    {dayPositive ? '+' : ''}
                    {formatCurrency(
                      holding.dayChange
                    )}
                  </span>

                </td>

              </tr>
            );
          })}

        </tbody>

      </table>

    </div>
  );
}

export default HoldingsTable;