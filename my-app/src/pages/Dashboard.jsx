import PortfolioSummary from '../components/dashboard/PortfolioSummary';
import MarketOverview from '../components/dashboard/MarketOverview';
import Watchlist from '../components/dashboard/Watchlist';
import TopGainers from '../components/dashboard/TopGainers';
import TopLosers from '../components/dashboard/TopLosers';

import StockChart from '../components/stocks/StockChart';

import stocks from '../data/mockStocks';
import portfolio from '../data/mockPortfolio';

function Dashboard() {
  return (
    <main className="main-content">

      {/* Page Header */}

      <div className="page-header">

        <div>
          <h1>Dashboard</h1>

          <p>
            Here's an overview of your portfolio
            and the markets.
          </p>
        </div>

        <div className="market-status">

          <span className="status-dot"></span>

          Markets Open

        </div>

      </div>

      {/* Portfolio Summary */}

      <PortfolioSummary
        portfolio={portfolio}
      />

      {/* Market Overview */}

      <div className="dashboard-section">

        <MarketOverview />

      </div>

      {/* Chart + Watchlist */}

      <div className="dashboard-grid">

        <div className="dashboard-card portfolio-chart-card">

          <div className="card-header">

            <div>
              <h3>Portfolio Performance</h3>

              <span>
                Your portfolio value over time
              </span>
            </div>

            <div className="time-filters">

              <button>1W</button>

              <button className="active">
                1M
              </button>

              <button>3M</button>

              <button>1Y</button>

              <button>ALL</button>

            </div>

          </div>

          <StockChart stock={stocks[0]} 
            data={portfolio.performance}
          />

        </div>

        <Watchlist stocks={stocks} />

      </div>

      {/* Top Movers */}

      <div className="dashboard-grid movers-grid">

        <TopGainers stocks={stocks} />

        <TopLosers stocks={stocks} />

      </div>

    </main>
  );
}

export default Dashboard;