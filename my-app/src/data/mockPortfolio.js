const portfolio = {
  summary: {
    currentValue: 1284750.25,
    investedValue: 1128400.0,
    totalPnL: 156350.25,
    totalPnLPercent: 13.85,
    todayPnL: 8425.5,
    todayPnLPercent: 0.66,
  },

  holdings: [
    {
      symbol: 'RELIANCE',
      name: 'Reliance Industries',
      quantity: 40,
      avgPrice: 1280.25,
      currentPrice: 1425.5,
      investedValue: 51210,
      currentValue: 57020,
      pnl: 5810,
      pnlPercent: 11.34,
      dayChange: 1016,
      dayChangePercent: 1.82,
      sector: 'Energy',
    },

    {
      symbol: 'TCS',
      name: 'Tata Consultancy Services',
      quantity: 25,
      avgPrice: 3280.4,
      currentPrice: 3562.4,
      investedValue: 82010,
      currentValue: 89060,
      pnl: 7050,
      pnlPercent: 8.6,
      dayChange: -667.5,
      dayChangePercent: -0.74,
      sector: 'Technology',
    },

    {
      symbol: 'INFY',
      name: 'Infosys',
      quantity: 35,
      avgPrice: 1542.8,
      currentPrice: 1789.2,
      investedValue: 53998,
      currentValue: 62622,
      pnl: 8624,
      pnlPercent: 15.97,
      dayChange: 712.25,
      dayChangePercent: 1.15,
      sector: 'Technology',
    },

    {
      symbol: 'HDFCBANK',
      name: 'HDFC Bank',
      quantity: 50,
      avgPrice: 1725.6,
      currentPrice: 1942.8,
      investedValue: 86280,
      currentValue: 97140,
      pnl: 10860,
      pnlPercent: 12.59,
      dayChange: 923,
      dayChangePercent: 0.97,
      sector: 'Financial Services',
    },

    {
      symbol: 'ICICIBANK',
      name: 'ICICI Bank',
      quantity: 45,
      avgPrice: 1158.25,
      currentPrice: 1285.35,
      investedValue: 52121.25,
      currentValue: 57840.75,
      pnl: 5719.5,
      pnlPercent: 10.97,
      dayChange: -381,
      dayChangePercent: -0.65,
      sector: 'Financial Services',
    },

    {
      symbol: 'SBIN',
      name: 'State Bank of India',
      quantity: 60,
      avgPrice: 698.5,
      currentPrice: 812.6,
      investedValue: 41910,
      currentValue: 48756,
      pnl: 6846,
      pnlPercent: 16.33,
      dayChange: 735,
      dayChangePercent: 1.53,
      sector: 'Financial Services',
    },

    {
      symbol: 'BHARTIARTL',
      name: 'Bharti Airtel',
      quantity: 30,
      avgPrice: 1540.25,
      currentPrice: 1895.7,
      investedValue: 46207.5,
      currentValue: 56871,
      pnl: 10663.5,
      pnlPercent: 23.08,
      dayChange: 947,
      dayChangePercent: 1.69,
      sector: 'Telecommunications',
    },

    {
      symbol: 'ITC',
      name: 'ITC Limited',
      quantity: 100,
      avgPrice: 398.2,
      currentPrice: 438.25,
      investedValue: 39820,
      currentValue: 43825,
      pnl: 4005,
      pnlPercent: 10.06,
      dayChange: -414.5,
      dayChangePercent: -0.94,
      sector: 'Consumer Defensive',
    },
  ],

  allocation: [
    {
      sector: 'Financial Services',
      value: 203736.75,
      percentage: 31.4,
    },
    {
      sector: 'Technology',
      value: 151682,
      percentage: 23.4,
    },
    {
      sector: 'Energy',
      value: 57020,
      percentage: 8.8,
    },
    {
      sector: 'Telecommunications',
      value: 56871,
      percentage: 8.8,
    },
    {
      sector: 'Consumer Defensive',
      value: 43825,
      percentage: 6.8,
    },
    {
      sector: 'Others',
      value: 134520,
      percentage: 20.8,
    },
  ],

  performance: [
    {
      date: 'Mar',
      value: 1080000,
    },
    {
      date: 'Apr',
      value: 1125000,
    },
    {
      date: 'May',
      value: 1168000,
    },
    {
      date: 'Jun',
      value: 1195000,
    },
    {
      date: 'Jul',
      value: 1243000,
    },
    {
      date: 'Aug',
      value: 1284750,
    },
  ],
};

export default portfolio;