import {
  ArrowBack,
  Star,
  StarBorder,
  TrendingUp,
  TrendingDown,
} from '@mui/icons-material';

import { useState } from 'react';

import StockChart from '../components/stocks/StockChart';

import StockStatistics from '../components/stocks/StockStatistics';

import OrderForm from '../components/orders/OrderForm';

function StockDetails({
  stock,
  onBack,
}) {

  const [watchlisted, setWatchlisted] =
    useState(false);

  if (!stock) {
    return (
      <main className="main-content">

        <div className="empty-stocks">

          <h3>
            No stock selected
          </h3>

          <p>
            Please select a stock from Markets.
          </p>

        </div>

      </main>
    );
  }

  const currency =
    stock.exchange === 'US' ? '$' : '₹';

  return (
    <main className="main-content stock-details-page">

      {/* BACK */}

      <button
        className="back-button"
        onClick={onBack}
      >
        <ArrowBack />

        Back to Markets
      </button>

      {/* STOCK HEADER */}

      <div className="stock-details-header">

        <div className="stock-header-left">

          <div className="large-stock-logo">
            {stock.symbol.substring(0, 2)}
          </div>

          <div className="stock-title">

            <div className="stock-title-row">

              <h1>
                {stock.symbol}
              </h1>

              <span className="exchange-badge">
                {stock.exchange}
              </span>

              <button
                className="details-watchlist-button"
                onClick={() =>
                  setWatchlisted(
                    !watchlisted
                  )
                }
              >
                {watchlisted ? (
                  <Star className="star-filled" />
                ) : (
                  <StarBorder />
                )}
              </button>

            </div>

            <p>
              {stock.name}
            </p>

            <span className="stock-sector">
              {stock.sector}
            </span>

          </div>

        </div>

        <div className="stock-price-section">

          <strong className="large-stock-price">

            {currency}

            {stock.price.toLocaleString(
              'en-IN',
              {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              }
            )}

          </strong>

          <div
            className={
              stock.positive
                ? 'stock-change positive'
                : 'stock-change negative'
            }
          >

            {stock.positive ? (
              <TrendingUp />
            ) : (
              <TrendingDown />
            )}

            {stock.positive ? '+' : ''}

            {stock.change.toFixed(2)}

            &nbsp;

            ({stock.positive ? '+' : ''}

            {stock.changePercent.toFixed(2)}%)

          </div>

        </div>

      </div>

      {/* MAIN CONTENT */}

      <div className="stock-details-grid">

        <div className="stock-details-left">

          {/* CHART */}

          <div className="stock-details-card">

            <StockChart
              stock={stock}
            />

          </div>

          {/* STATISTICS */}

          <StockStatistics
            stock={stock}
          />

          {/* COMPANY */}

          <div className="company-info-card">

            <div className="section-title">

              <h3>
                About {stock.name}
              </h3>

            </div>

            <p>
              {stock.name} is a publicly traded
              company listed on the {stock.exchange}.
              This section will eventually be
              populated using company fundamentals
              and market data retrieved from the
              backend API.
            </p>

          </div>

        </div>

        {/* ORDER PANEL */}

        <div className="stock-details-right">

          <OrderForm
            stock={stock}
          />

        </div>

      </div>

    </main>
  );
}

export default StockDetails;