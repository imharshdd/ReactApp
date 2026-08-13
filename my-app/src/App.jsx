import { useState } from 'react';

import Sidebar from './components/layout/Sidebar';
import TopBar from './components/layout/TopBar';
import MarketTicker from './components/layout/MarketTicker';

import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Markets from './pages/Markets';
import StockDetails from './pages/StockDetails';
import Portfolio from './pages/Portfolio';
import Orders from './pages/Orders';
import Profile from './pages/Profile';
import Settings from './pages/Settings';

import './App.css';

function TradingDashboard({
  user,
  onLogout,
}) {

  const [activePage, setActivePage] =
    useState('dashboard');

  const [selectedStock, setSelectedStock] =
    useState(null);

  const handleNavigation = (page) => {

    setActivePage(page);

    if (page !== 'stock-details') {
      setSelectedStock(null);
    }
  };

  const handleStockSelect = (stock) => {

    setSelectedStock(stock);

    setActivePage('stock-details');
  };

  const handleBackToMarkets = () => {

    setSelectedStock(null);

    setActivePage('markets');
  };

  const renderPage = () => {

    switch (activePage) {

        case 'markets':
          return (
            <Markets
              onStockSelect={handleStockSelect}
            />
          );

        case 'stock-details':
          return (
            <StockDetails
              stock={selectedStock}
              onBack={handleBackToMarkets}
            />
          );

        case 'portfolio':
          return <Portfolio />;

        case 'orders':
          return <Orders />;

        case 'profile':
          return <Profile />;

        case 'settings':
          return <Settings />;

        case 'dashboard':
        default:
          return <Dashboard />;
      }
  };

  return (
    <div className="app">

      <Sidebar
        activePage={activePage}
        onNavigate={handleNavigation}
        onLogout={onLogout}
      />

      <div className="main-container">

        <TopBar />

        <MarketTicker />

        {renderPage()}

      </div>

    </div>
  );
}

function App() {

  const [user, setUser] =
    useState(null);

  const handleLogin = (loginData) => {
    setUser(loginData);
  };

  const handleLogout = () => {
    setUser(null);
  };

  if (!user) {

    return (
      <Login
        onLogin={handleLogin}
      />
    );

  }

  return (
    <TradingDashboard
      user={user}
      onLogout={handleLogout}
    />
  );
}

export default App;