import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
} from 'recharts';

function PortfolioAllocation({ allocation }) {

  return (
    <div className="portfolio-allocation-card">

      <div className="portfolio-section-header">

        <div>

          <h3>
            Portfolio Allocation
          </h3>

          <span>
            By sector
          </span>

        </div>

      </div>

      <div className="allocation-content">

        <div className="allocation-chart">

          <ResponsiveContainer
            width="100%"
            height="100%"
          >

            <PieChart>

              <Pie
                data={allocation}
                dataKey="percentage"
                nameKey="sector"
                cx="50%"
                cy="50%"
                innerRadius="60%"
                outerRadius="85%"
                paddingAngle={2}
              >

                {allocation.map(
                  (item, index) => (
                    <Cell
                      key={item.sector}
                      fill={`hsl(${215 + index * 28}, 70%, ${
                        50 + index * 3
                      }%)`}
                    />
                  )
                )}

              </Pie>

              <Tooltip
                formatter={(value) =>
                  `${value}%`
                }
              />

            </PieChart>

          </ResponsiveContainer>

        </div>

        <div className="allocation-list">

          {allocation.map(
            (item, index) => (

              <div
                className="allocation-item"
                key={item.sector}
              >

                <div className="allocation-name">

                  <span
                    className="allocation-dot"
                    style={{
                      background: `hsl(${
                        215 + index * 28
                      }, 70%, ${
                        50 + index * 3
                      }%)`,
                    }}
                  />

                  <span>
                    {item.sector}
                  </span>

                </div>

                <strong>
                  {item.percentage}%
                </strong>

              </div>

            )
          )}

        </div>

      </div>

    </div>
  );
}

export default PortfolioAllocation;