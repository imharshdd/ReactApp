import { useState } from 'react';

function OrderForm({ stock }) {

  const [orderType, setOrderType] = useState('BUY');

  const [quantity, setQuantity] = useState(1);

  const [orderMode, setOrderMode] = useState('MARKET');

  const totalValue =
    stock.price * quantity;

  const currency =
    stock.exchange === 'US' ? '$' : '₹';

  return (
    <div className="order-form-card">

      <div className="order-form-header">

        <h3>
          Place Order
        </h3>

        <span>
          {stock.symbol}
        </span>

      </div>

      {/* BUY / SELL */}

      <div className="order-type-tabs">

        <button
          className={
            orderType === 'BUY'
              ? 'order-type buy active'
              : 'order-type buy'
          }
          onClick={() =>
            setOrderType('BUY')
          }
        >
          Buy
        </button>

        <button
          className={
            orderType === 'SELL'
              ? 'order-type sell active'
              : 'order-type sell'
          }
          onClick={() =>
            setOrderType('SELL')
          }
        >
          Sell
        </button>

      </div>

      {/* ORDER MODE */}

      <div className="form-field">

        <label>
          Order Type
        </label>

        <select
          value={orderMode}
          onChange={(event) =>
            setOrderMode(event.target.value)
          }
        >
          <option value="MARKET">
            Market
          </option>

          <option value="LIMIT">
            Limit
          </option>

          <option value="STOP">
            Stop Loss
          </option>
        </select>

      </div>

      {/* QUANTITY */}

      <div className="form-field">

        <label>
          Quantity
        </label>

        <input
          type="number"
          min="1"
          value={quantity}
          onChange={(event) =>
            setQuantity(
              Math.max(
                1,
                Number(event.target.value)
              )
            )
          }
        />

      </div>

      {/* PRICE */}

      <div className="form-field">

        <label>
          Price
        </label>

        <div className="price-input">

          <span>
            {currency}
          </span>

          <input
            type="text"
            value={stock.price.toFixed(2)}
            readOnly
          />

        </div>

      </div>

      {/* SUMMARY */}

      <div className="order-summary">

        <div>
          <span>
            Estimated value
          </span>

          <strong>
            {currency}
            {totalValue.toLocaleString(
              'en-IN',
              {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              }
            )}
          </strong>
        </div>

      </div>

      <button
        className={
          orderType === 'BUY'
            ? 'place-order-button buy-button'
            : 'place-order-button sell-button'
        }
        onClick={() => {
          alert(
            `${orderType} order placed for ${quantity} ${stock.symbol}`
          );
        }}
      >
        {orderType === 'BUY'
          ? `Buy ${stock.symbol}`
          : `Sell ${stock.symbol}`}
      </button>

      <p className="order-disclaimer">
        This is a simulated order. No real
        transaction will be executed.
      </p>

    </div>
  );
}

export default OrderForm;