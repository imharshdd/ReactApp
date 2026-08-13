function MarketTicker() {

  const markets = [
    {
      name: 'NIFTY 50',
      value: '24,638.90',
      change: '+0.72%',
      positive: true,
    },
    {
      name: 'SENSEX',
      value: '80,542.10',
      change: '+0.58%',
      positive: true,
    },
    {
      name: 'BANK NIFTY',
      value: '55,184.35',
      change: '-0.21%',
      positive: false,
    },
    {
      name: 'NASDAQ',
      value: '21,242.70',
      change: '+1.15%',
      positive: true,
    },
    {
      name: 'S&P 500',
      value: '6,412.10',
      change: '+0.43%',
      positive: true,
    },
  ];

  return (
    <div className="market-ticker">

      {markets.map((market) => (
        <div className="ticker-item" key={market.name}>

          <span className="ticker-name">
            {market.name}
          </span>

          <span className="ticker-value">
            {market.value}
          </span>

          <span
            className={`ticker-change ${
              market.positive ? 'positive' : 'negative'
            }`}
          >
            {market.change}
          </span>

        </div>
      ))}

    </div>
  );
}

export default MarketTicker;