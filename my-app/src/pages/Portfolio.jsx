import {
  AccountBalanceWallet,
  TrendingUp,
  TrendingDown,
  PieChart,
} from '@mui/icons-material';

import portfolio from '../data/mockPortfolio';

import HoldingsTable
  from '../components/portfolio/HoldingsTable';

import PortfolioAllocation
  from '../components/portfolio/PortfolioAllocation';

import PortfolioPerformance
  from '../components/portfolio/PortfolioPerformance';

function Portfolio() {

  const {
    summary,
    holdings,
    allocation,
    performance,
  } = portfolio;

  const formatCurrency = (value) => {
    return `₹${value.toLocaleString('en-IN', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;
  };

  return (
    <main className="main-content">

      {/* HEADER */}

      <div className="page-header">

        <div>

          <h1>
            Portfolio
          </h1>

          <p>
            Track your investments and portfolio
            performance.
          </p>

        </div>

        <div className="portfolio-date">
          As of today
        </div>

      </div>

      {/* SUMMARY */}

      <div className="portfolio-summary-grid">

        <div className="portfolio-summary-card">

          <div className="summary-icon blue">
            <AccountBalanceWallet />
          </div>

          <div>

            <span>
              Current Value
            </span>

            <strong>
              {formatCurrency(
                summary.currentValue
              )}
            </strong>

          </div>

        </div>

        <div className="portfolio-summary-card">

          <div className="summary-icon purple">
            <PieChart />
          </div>

          <div>

            <span>
              Invested Value
            </span>

            <strong>
              {formatCurrency(
                summary.investedValue
              )}
            </strong>

          </div>

        </div>

        <div className="portfolio-summary-card">

          <div className="summary-icon green">
            <TrendingUp />
          </div>

          <div>

            <span>
              Total P&L
            </span>

            <strong className="positive">
              +{formatCurrency(
                summary.totalPnL
              )}
            </strong>

            <small className="positive">
              +{summary.totalPnLPercent}%
            </small>

          </div>

        </div>

        <div className="portfolio-summary-card">

          <div className="summary-icon green">
            <TrendingUp />
          </div>

          <div>

            <span>
              Today's P&L
            </span>

            <strong className="positive">
              +{formatCurrency(
                summary.todayPnL
              )}
            </strong>

            <small className="positive">
              +{summary.todayPnLPercent}%
            </small>

          </div>

        </div>

      </div>

      {/* PERFORMANCE + ALLOCATION */}

      <div className="portfolio-analytics-grid">

        <PortfolioPerformance
          performance={performance}
        />

        <PortfolioAllocation
          allocation={allocation}
        />

      </div>

      {/* HOLDINGS */}

      <div className="holdings-card">

        <div className="holdings-header">

          <div>

            <h2>
              Your Holdings
            </h2>

            <span>
              {holdings.length} stocks
            </span>

          </div>

          <button className="view-all-button">
            View All
          </button>

        </div>

        <HoldingsTable
          holdings={holdings}
        />

      </div>

    </main>
  );
}

export default Portfolio;