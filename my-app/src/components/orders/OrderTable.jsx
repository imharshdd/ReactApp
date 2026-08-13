import {
  CancelOutlined,
  TrendingDown,
  TrendingUp,
} from '@mui/icons-material';

function OrderTable({
  orders,
  onCancelOrder,
}) {

  const formatCurrency = (value) => {
    return `₹${value.toLocaleString('en-IN', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;
  };

  if (orders.length === 0) {
    return (
      <div className="orders-empty">
        <div className="orders-empty-icon">
          <CancelOutlined />
        </div>

        <h3>
          No orders found
        </h3>

        <p>
          There are no orders in this category.
        </p>
      </div>
    );
  }

  return (
    <div className="orders-table-container">

      <table className="orders-table">

        <thead>

          <tr>
            <th>Order ID</th>
            <th>Stock</th>
            <th>Side</th>
            <th>Type</th>
            <th>Quantity</th>
            <th>Price</th>
            <th>Total Value</th>
            <th>Date</th>
            <th>Status</th>
            <th>Action</th>
          </tr>

        </thead>

        <tbody>

          {orders.map((order) => {

            const isBuy =
              order.side === 'BUY';

            return (
              <tr key={order.id}>

                {/* ORDER ID */}

                <td>

                  <span className="order-id">
                    {order.id}
                  </span>

                </td>

                {/* STOCK */}

                <td>

                  <div className="order-stock">

                    <div className="order-stock-logo">
                      {order.symbol.substring(0, 2)}
                    </div>

                    <div className="order-stock-info">

                      <strong>
                        {order.symbol}
                      </strong>

                      <span>
                        {order.name}
                      </span>

                    </div>

                  </div>

                </td>

                {/* SIDE */}

                <td>

                  <span
                    className={
                      isBuy
                        ? 'order-side buy'
                        : 'order-side sell'
                    }
                  >

                    {isBuy ? (
                      <TrendingUp />
                    ) : (
                      <TrendingDown />
                    )}

                    {order.side}

                  </span>

                </td>

                {/* TYPE */}

                <td>

                  <span className="order-type-badge">
                    {order.type}
                  </span>

                </td>

                {/* QUANTITY */}

                <td>
                  {order.quantity}
                </td>

                {/* PRICE */}

                <td>

                  <strong className="order-price">
                    {formatCurrency(
                      order.price
                    )}
                  </strong>

                </td>

                {/* TOTAL */}

                <td>

                  <strong className="order-total">
                    {formatCurrency(
                      order.total
                    )}
                  </strong>

                </td>

                {/* DATE */}

                <td>

                  <div className="order-date">

                    <span>
                      {order.date}
                    </span>

                    <small>
                      {order.time}
                    </small>

                  </div>

                </td>

                {/* STATUS */}

                <td>

                  <span
                    className={`order-status ${order.status.toLowerCase()}`}
                  >
                    <span className="order-status-dot" />

                    {order.status}
                  </span>

                </td>

                {/* ACTION */}

                <td>

                  {order.status === 'OPEN' ? (

                    <button
                      className="cancel-order-button"
                      onClick={() =>
                        onCancelOrder(
                          order.id
                        )
                      }
                    >
                      Cancel
                    </button>

                  ) : (

                    <span className="no-action">
                      —
                    </span>

                  )}

                </td>

              </tr>
            );
          })}

        </tbody>

      </table>

    </div>
  );
}

export default OrderTable;