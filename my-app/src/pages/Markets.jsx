import { useMemo, useState } from 'react';

import {
  Search,
  FilterList,
  TrendingUp,
  TrendingDown,
} from '@mui/icons-material';

import StockTable from '../components/stocks/StockTable';

import stocks from '../data/mockStocks';

function Markets({ onStockSelect }) {
  const [activeMarket, setActiveMarket] = useState('ALL');

  const [searchQuery, setSearchQuery] = useState('');

  const markets = [
    {
      key: 'ALL',
      label: 'All Markets',
    },
    {
      key: 'NSE',
      label: 'NSE',
    },
    {
      key: 'BSE',
      label: 'BSE',
    },
    {
      key: 'US',
      label: 'US Markets',
    },
  ];

  const filteredStocks = useMemo(() => {

    return stocks.filter((stock) => {

      const matchesMarket =
        activeMarket === 'ALL' ||
        stock.exchange === activeMarket;

      const query =
        searchQuery.toLowerCase().trim();

      const matchesSearch =
        !query ||
        stock.symbol
          .toLowerCase()
          .includes(query) ||
        stock.name
          .toLowerCase()
          .includes(query) ||
        stock.sector
          .toLowerCase()
          .includes(query);

      return matchesMarket && matchesSearch;

    });

  }, [activeMarket, searchQuery]);

  const totalStocks = filteredStocks.length;

  const gainers = filteredStocks.filter(
    (stock) => stock.positive
  ).length;

  const losers = filteredStocks.filter(
    (stock) => !stock.positive
  ).length;

  return (
    <main className="main-content">

      {/* Header */}

      <div className="page-header">

        <div>

          <h1>
            Markets
          </h1>

          <p>
            Explore stocks and market opportunities.
          </p>

        </div>

        <div className="market-status">

          <span className="status-dot"></span>

          Markets Open

        </div>

      </div>

      {/* Market Statistics */}

      <div className="markets-summary">

        <div className="market-stat">

          <div className="market-stat-icon blue">
            <TrendingUp />
          </div>

          <div>
            <span>Total Stocks</span>

            <strong>
              {totalStocks}
            </strong>
          </div>

        </div>

        <div className="market-stat">

          <div className="market-stat-icon green">
            <TrendingUp />
          </div>

          <div>
            <span>Gainers</span>

            <strong className="positive">
              {gainers}
            </strong>
          </div>

        </div>

        <div className="market-stat">

          <div className="market-stat-icon red">
            <TrendingDown />
          </div>

          <div>
            <span>Losers</span>

            <strong className="negative">
              {losers}
            </strong>
          </div>

        </div>

      </div>

      {/* Market Tabs */}

      <div className="markets-toolbar">

        <div className="market-tabs">

          {markets.map((market) => (

            <button
              key={market.key}
              className={
                activeMarket === market.key
                  ? 'market-tab active'
                  : 'market-tab'
              }
              onClick={() =>
                setActiveMarket(market.key)
              }
            >
              {market.label}
            </button>

          ))}

        </div>

        <div className="markets-actions">

          <div className="market-search">

            <Search />

            <input
              type="text"
              placeholder="Search stocks..."
              value={searchQuery}
              onChange={(event) =>
                setSearchQuery(event.target.value)
              }
            />

          </div>

          <button className="filter-button">

            <FilterList />

            Filters

          </button>

        </div>

      </div>

      {/* Stock Table */}

      <div className="markets-table-card">

        <div className="markets-table-header">

          <div>

            <h2>
              Stocks
            </h2>

            <span>
              {totalStocks} stocks available
            </span>

          </div>

          <div className="table-update">
            ● Updated just now
          </div>

        </div>

        <StockTable
          stocks={filteredStocks}
          onStockSelect={onStockSelect}
        />

      </div>

    </main>
  );
}

export default Markets;