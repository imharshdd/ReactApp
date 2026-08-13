import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

function PortfolioPerformance({
  performance,
}) {

  return (
    <div className="portfolio-performance-card">

      <div className="portfolio-section-header">

        <div>

          <h3>
            Portfolio Performance
          </h3>

          <span>
            Portfolio value over time
          </span>

        </div>

        <select defaultValue="6M">

          <option value="1M">
            1 Month
          </option>

          <option value="3M">
            3 Months
          </option>

          <option value="6M">
            6 Months
          </option>

          <option value="1Y">
            1 Year
          </option>

        </select>

      </div>

      <div className="portfolio-performance-chart">

        <ResponsiveContainer
          width="100%"
          height="100%"
        >

          <AreaChart data={performance}>

            <defs>

              <linearGradient
                id="portfolioGradient"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >

                <stop
                  offset="0%"
                  stopOpacity={0.2}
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
              dataKey="date"
              axisLine={false}
              tickLine={false}
              tick={{
                fontSize: 10,
              }}
            />

            <YAxis
              axisLine={false}
              tickLine={false}
              width={60}
              tick={{
                fontSize: 9,
              }}
            />

            <Tooltip
              formatter={(value) =>
                `₹${Number(value).toLocaleString(
                  'en-IN'
                )}`
              }
            />

            <Area
              type="monotone"
              dataKey="value"
              strokeWidth={2}
              fill="url(#portfolioGradient)"
            />

          </AreaChart>

        </ResponsiveContainer>

      </div>

    </div>
  );
}

export default PortfolioPerformance;