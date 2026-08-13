function StockStatistics({ stock }) {

  const statistics = [
    {
      label: 'Open',
      value: '₹1,398.20',
    },
    {
      label: 'Previous Close',
      value: '₹1,400.10',
    },
    {
      label: 'Day High',
      value: '₹1,431.80',
    },
    {
      label: 'Day Low',
      value: '₹1,386.50',
    },
    {
      label: '52W High',
      value: '₹1,525.00',
    },
    {
      label: '52W Low',
      value: '₹1,052.30',
    },
    {
      label: 'P/E Ratio',
      value: '28.42',
    },
    {
      label: 'Dividend Yield',
      value: '0.68%',
    },
    {
      label: 'Volume',
      value: stock.volume,
    },
    {
      label: 'Market Cap',
      value: stock.marketCap,
    },
  ];

  return (
    <div className="stock-statistics-card">

      <div className="section-title">

        <h3>
          Market Statistics
        </h3>

      </div>

      <div className="statistics-grid">

        {statistics.map((item) => (

          <div
            className="statistic-item"
            key={item.label}
          >

            <span>
              {item.label}
            </span>

            <strong>
              {item.value}
            </strong>

          </div>

        ))}

      </div>

    </div>
  );
}

export default StockStatistics;