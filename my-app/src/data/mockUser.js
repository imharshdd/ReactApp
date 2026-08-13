const user = {
  profile: {
    firstName: 'John',
    lastName: 'Doe',
    email: 'trader@tradex.com',
    phone: '+91 98765 43210',
    dateOfBirth: '15 March 1995',
  },

  account: {
    accountId: 'TRX-2026-001284',
    accountType: 'Individual',
    kycStatus: 'Verified',
    accountCreated: '12 January 2024',
    baseCurrency: 'INR',
  },

  preferences: {
    defaultExchange: 'NSE',
    defaultOrderType: 'MARKET',
    marketAlerts: true,
    orderNotifications: true,
    emailNotifications: true,
  },

  security: {
    twoFactorEnabled: true,
    lastPasswordChange: '15 July 2026',
  },
};

export default user;