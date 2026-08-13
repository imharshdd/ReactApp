import { TrendingUp, TrendingDown } from '@mui/icons-material';

function MarketOverview() {
  const markets = [
    {
      name: 'NIFTY 50',
      value: '24,638.90',
      change: '+176.25',
      percentage: '+0.72%',
      positive: true,
    },
    {
      name: 'SENSEX',
      value: '80,542.10',
      change: '+465.20',
      percentage: '+0.58%',
      positive: true,
    },
    {
      name: 'BANK NIFTY',
      value: '55,184.35',
      change: '-116.40',
      percentage: '-0.21%',
      positive: false,
    },
    {
      name: 'NASDAQ',
      value: '21,242.70',
      change: '+241.80',
      percentage: '+1.15%',
      positive: true,
    },
  ];

  return (
    <div className="dashboard-card">

      <div className="card-header">

        <div>
          <h3>Market Overview</h3>
          <span>Today's market performance</span>
        </div>

        <button className="view-all-button">
          View all
        </button>

      </div>

      <div className="market-overview-grid">

        {markets.map((market) => {

          const TrendIcon = market.positive
            ? TrendingUp
            : TrendingDown;

          return (
            <div
              className="market-overview-item"
              key={market.name}
            >

              <div className="market-item-header">

                <span className="market-item-name">
                  {market.name}
                </span>

                <TrendIcon
                  className={
                    market.positive
                      ? 'trend-positive'
                      : 'trend-negative'
                  }
                />

              </div>

              <strong className="market-item-value">
                {market.value}
              </strong>

              <div
                className={
                  market.positive
                    ? 'market-item-change positive'
                    : 'market-item-change negative'
                }
              >
                {market.change} ({market.percentage})
              </div>

            </div>
          );
        })}

      </div>

    </div>
  );
}

export default MarketOverview;