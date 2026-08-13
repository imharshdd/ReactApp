import {
  AccountBalanceWallet,
  TrendingUp,
  Savings,
  Payments,
} from '@mui/icons-material';

function PortfolioSummary({ portfolio }) {

  const summary = portfolio.summary;

  const cards = [
    {
      title: 'Total Portfolio Value',
      value: `₹${summary.currentValue.toLocaleString(
        'en-IN',
        {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        }
      )}`,
      subtitle: 'Current value',
      icon: AccountBalanceWallet,
      type: 'blue',
    },

    {
      title: "Today's P&L",
      value: `₹${summary.todayPnL.toLocaleString(
        'en-IN',
        {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        }
      )}`,
      subtitle: `+${summary.todayPnLPercent}% today`,
      icon: TrendingUp,
      type: 'green',
    },

    {
      title: 'Total Investment',
      value: `₹${summary.investedValue.toLocaleString(
        'en-IN',
        {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        }
      )}`,
      subtitle: 'Invested capital',
      icon: Savings,
      type: 'purple',
    },

    {
      title: 'Available Cash',
      value: '₹84,500.00',
      subtitle: 'Available to trade',
      icon: Payments,
      type: 'orange',
    },
  ];

  return (
    <div className="portfolio-summary">

      {cards.map((card) => {

        const Icon = card.icon;

        return (
          <div
            className="summary-card"
            key={card.title}
          >

            <div className="summary-card-top">

              <span className="summary-title">
                {card.title}
              </span>

              <div
                className={`summary-icon ${card.type}`}
              >
                <Icon />
              </div>

            </div>

            <div className="summary-value">
              {card.value}
            </div>

            <div className="summary-subtitle">
              {card.subtitle}
            </div>

          </div>
        );

      })}

    </div>
  );
}

export default PortfolioSummary;