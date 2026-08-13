const settings = {
  appearance: {
    compactMode: false,
    showMarketSummary: true,
  },

  trading: {
    confirmOrders: true,
    defaultOrderType: 'MARKET',
    defaultExchange: 'NSE',
  },

  notifications: {
    orderUpdates: true,
    priceAlerts: true,
    marketNews: false,
    emailNotifications: true,
  },

  security: {
    twoFactorAuthentication: true,
    loginAlerts: true,
  },
};

export default settings;