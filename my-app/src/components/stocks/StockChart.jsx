import React from 'react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

const chartData = {
  '1D': [
    { time: '09:15', price: 1388 },
    { time: '10:00', price: 1395 },
    { time: '11:00', price: 1402 },
    { time: '12:00', price: 1398 },
    { time: '13:00', price: 1410 },
    { time: '14:00', price: 1418 },
    { time: '15:00', price: 1425 },
    { time: '15:30', price: 1425.5 },
  ],

  '1W': [
    { time: 'Mon', price: 1368 },
    { time: 'Tue', price: 1382 },
    { time: 'Wed', price: 1401 },
    { time: 'Thu', price: 1395 },
    { time: 'Fri', price: 1425.5 },
  ],

  '1M': [
    { time: 'Week 1', price: 1325 },
    { time: 'Week 2', price: 1370 },
    { time: 'Week 3', price: 1355 },
    { time: 'Week 4', price: 1425.5 },
  ],

  '1Y': [
    { time: 'Jan', price: 1180 },
    { time: 'Mar', price: 1250 },
    { time: 'May', price: 1310 },
    { time: 'Jul', price: 1380 },
    { time: 'Aug', price: 1425.5 },
  ],

  'MAX': [
    { time: '2022', price: 820 },
    { time: '2023', price: 1040 },
    { time: '2024', price: 1280 },
    { time: '2025', price: 1360 },
    { time: '2026', price: 1425.5 },
  ],
};

function StockChart({ stock }) {
  const periods = ['1D', '1W', '1M', '1Y', 'MAX'];

  const [activePeriod, setActivePeriod] = React.useState('1D');

  const data = chartData[activePeriod];

  return (
    <div className="stock-chart">

      <div className="chart-header">

        <div>
          <span className="chart-label">
            Price
          </span>

          <div className="chart-current-price">

            {stock.exchange === 'US' ? '$' : '₹'}

            {stock.price.toLocaleString('en-IN', {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}

            <span
              className={
                stock.positive
                  ? 'chart-positive'
                  : 'chart-negative'
              }
            >
              {stock.positive ? '+' : ''}
              {stock.changePercent.toFixed(2)}%
            </span>

          </div>

        </div>

        <div className="chart-periods">

          {periods.map((period) => (

            <button
              key={period}
              className={
                activePeriod === period
                  ? 'chart-period active'
                  : 'chart-period'
              }
              onClick={() =>
                setActivePeriod(period)
              }
            >
              {period}
            </button>

          ))}

        </div>

      </div>

      <div className="chart-container">

        <ResponsiveContainer
          width="100%"
          height="100%"
        >

          <AreaChart data={data}>

            <defs>

              <linearGradient
                id="stockGradient"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop
                  offset="0%"
                  stopOpacity={0.25}
                />

                <stop
                  offset="100%"
                  stopOpacity={0}
                />
              </linearGradient>

            </defs>

            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
            />

            <XAxis
              dataKey="time"
              tick={{
                fontSize: 10,
              }}
              axisLine={false}
              tickLine={false}
            />

            <YAxis
              domain={['auto', 'auto']}
              tick={{
                fontSize: 10,
              }}
              axisLine={false}
              tickLine={false}
              width={55}
            />

            <Tooltip
              formatter={(value) => [
                `${stock.exchange === 'US' ? '$' : '₹'}${value}`,
                'Price',
              ]}
            />

            <Area
              type="monotone"
              dataKey="price"
              strokeWidth={2}
              fill="url(#stockGradient)"
              fillOpacity={1}
            />

          </AreaChart>

        </ResponsiveContainer>

      </div>

    </div>
  );
}

export default StockChart;