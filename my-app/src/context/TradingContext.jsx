import {
  createContext,
  useContext,
  useMemo,
  useState,
} from 'react';

import stocks from '../data/mockStocks';
import initialOrders from '../data/mockOrders';
import initialPortfolio from '../data/mockPortfolio';

const TradingContext = createContext(null);

export function TradingProvider({ children }) {

  const [watchlist, setWatchlist] = useState([
    'RELIANCE',
    'TCS',
    'INFY',
    'HDFCBANK',
  ]);

  const [orders, setOrders] = useState(initialOrders);

  const [portfolio, setPortfolio] =
    useState(initialPortfolio);

  const toggleWatchlist = (symbol) => {

    setWatchlist((current) => {

      if (current.includes(symbol)) {
        return current.filter(
          (item) => item !== symbol
        );
      }

      return [...current, symbol];
    });
  };

  const isInWatchlist = (symbol) => {
    return watchlist.includes(symbol);
  };

  const cancelOrder = (orderId) => {

    setOrders((current) =>
      current.map((order) =>
        order.id === orderId
          ? {
              ...order,
              status: 'CANCELLED',
            }
          : order
      )
    );
  };

  const placeOrder = ({
    symbol,
    side,
    type,
    quantity,
    price,
  }) => {

    const stock = stocks.find(
      (item) => item.symbol === symbol
    );

    if (!stock) {
      return;
    }

    const executionPrice =
      type === 'MARKET'
        ? stock.price
        : price;

    const newOrder = {
      id: `ORD-${Date.now()}`,
      symbol: stock.symbol,
      name: stock.name,
      side,
      type,
      quantity,
      price: executionPrice,
      total:
        Number(quantity) *
        Number(executionPrice),
      status:
        type === 'MARKET'
          ? 'COMPLETED'
          : 'OPEN',
      date: new Date().toLocaleDateString(
        'en-IN',
        {
          day: '2-digit',
          month: 'short',
          year: 'numeric',
        }
      ),
      time: new Date().toLocaleTimeString(
        'en-IN',
        {
          hour: '2-digit',
          minute: '2-digit',
        }
      ),
    };

    setOrders((current) => [
      newOrder,
      ...current,
    ]);
  };

  const value = useMemo(
    () => ({
      stocks,

      watchlist,

      orders,

      portfolio,

      toggleWatchlist,

      isInWatchlist,

      cancelOrder,

      placeOrder,

    }),
    [
      watchlist,
      orders,
      portfolio,
    ]
  );

  return (
    <TradingContext.Provider value={value}>
      {children}
    </TradingContext.Provider>
  );
}

export function useTrading() {

  const context = useContext(
    TradingContext
  );

  if (!context) {
    throw new Error(
      'useTrading must be used inside TradingProvider'
    );
  }

  return context;
}