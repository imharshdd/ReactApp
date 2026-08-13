import {
  Settings as SettingsIcon,
  Palette,
  TrendingUp,
  NotificationsNone,
  Security,
  CheckCircle,
} from '@mui/icons-material';

import { useState } from 'react';

import initialSettings from '../data/mockSettings';

function Settings() {

  const [settings, setSettings] =
    useState(initialSettings);

  const updateSetting = (
    section,
    key
  ) => {

    setSettings((current) => ({
      ...current,

      [section]: {
        ...current[section],

        [key]: !current[section][key],
      },
    }));
  };

  return (
    <main className="main-content">

      {/* HEADER */}

      <div className="page-header">

        <div>

          <h1>
            Settings
          </h1>

          <p>
            Configure your trading platform
            preferences.
          </p>

        </div>

      </div>

      {/* SETTINGS */}

      <div className="settings-container">

        {/* APPEARANCE */}

        <div className="settings-card">

          <div className="settings-card-header">

            <div className="settings-section-icon blue">
              <Palette />
            </div>

            <div>

              <h3>
                Appearance
              </h3>

              <span>
                Customize the way TradeX looks.
              </span>

            </div>

          </div>

          <div className="settings-list">

            <div className="setting-row">

              <div className="setting-info">

                <strong>
                  Compact Mode
                </strong>

                <span>
                  Use a more compact layout for
                  tables and trading data.
                </span>

              </div>

              <button
                className={
                  settings.appearance.compactMode
                    ? 'setting-toggle active'
                    : 'setting-toggle'
                }
                onClick={() =>
                  updateSetting(
                    'appearance',
                    'compactMode'
                  )
                }
              >
                <span />
              </button>

            </div>

            <div className="setting-row">

              <div className="setting-info">

                <strong>
                  Market Summary
                </strong>

                <span>
                  Show market summary information
                  on the dashboard.
                </span>

              </div>

              <button
                className={
                  settings.appearance.showMarketSummary
                    ? 'setting-toggle active'
                    : 'setting-toggle'
                }
                onClick={() =>
                  updateSetting(
                    'appearance',
                    'showMarketSummary'
                  )
                }
              >
                <span />
              </button>

            </div>

          </div>

        </div>

        {/* TRADING */}

        <div className="settings-card">

          <div className="settings-card-header">

            <div className="settings-section-icon green">
              <TrendingUp />
            </div>

            <div>

              <h3>
                Trading
              </h3>

              <span>
                Configure your trading preferences.
              </span>

            </div>

          </div>

          <div className="settings-list">

            <div className="setting-row">

              <div className="setting-info">

                <strong>
                  Confirm Orders
                </strong>

                <span>
                  Ask for confirmation before
                  placing an order.
                </span>

              </div>

              <button
                className={
                  settings.trading.confirmOrders
                    ? 'setting-toggle active'
                    : 'setting-toggle'
                }
                onClick={() =>
                  updateSetting(
                    'trading',
                    'confirmOrders'
                  )
                }
              >
                <span />
              </button>

            </div>

            <div className="setting-row">

              <div className="setting-info">

                <strong>
                  Default Exchange
                </strong>

                <span>
                  Exchange used when placing a
                  new order.
                </span>

              </div>

              <select
                className="settings-select"
                value={
                  settings.trading.defaultExchange
                }
                onChange={(event) =>
                  setSettings((current) => ({
                    ...current,

                    trading: {
                      ...current.trading,

                      defaultExchange:
                        event.target.value,
                    },
                  }))
                }
              >
                <option value="NSE">
                  NSE
                </option>

                <option value="BSE">
                  BSE
                </option>

              </select>

            </div>

            <div className="setting-row">

              <div className="setting-info">

                <strong>
                  Default Order Type
                </strong>

                <span>
                  Order type selected by default.
                </span>

              </div>

              <select
                className="settings-select"
                value={
                  settings.trading.defaultOrderType
                }
                onChange={(event) =>
                  setSettings((current) => ({
                    ...current,

                    trading: {
                      ...current.trading,

                      defaultOrderType:
                        event.target.value,
                    },
                  }))
                }
              >
                <option value="MARKET">
                  Market
                </option>

                <option value="LIMIT">
                  Limit
                </option>

              </select>

            </div>

          </div>

        </div>

        {/* NOTIFICATIONS */}

        <div className="settings-card">

          <div className="settings-card-header">

            <div className="settings-section-icon orange">
              <NotificationsNone />
            </div>

            <div>

              <h3>
                Notifications
              </h3>

              <span>
                Choose which notifications you
                want to receive.
              </span>

            </div>

          </div>

          <div className="settings-list">

            {[
              [
                'orderUpdates',
                'Order Updates',
                'Receive notifications when order status changes.',
              ],

              [
                'priceAlerts',
                'Price Alerts',
                'Receive alerts when stocks reach your target price.',
              ],

              [
                'marketNews',
                'Market News',
                'Receive important market news and updates.',
              ],

              [
                'emailNotifications',
                'Email Notifications',
                'Receive important notifications through email.',
              ],
            ].map(
              ([key, title, description]) => (

                <div
                  className="setting-row"
                  key={key}
                >

                  <div className="setting-info">

                    <strong>
                      {title}
                    </strong>

                    <span>
                      {description}
                    </span>

                  </div>

                  <button
                    className={
                      settings.notifications[key]
                        ? 'setting-toggle active'
                        : 'setting-toggle'
                    }
                    onClick={() =>
                      updateSetting(
                        'notifications',
                        key
                      )
                    }
                  >
                    <span />
                  </button>

                </div>

              )
            )}

          </div>

        </div>

        {/* SECURITY */}

        <div className="settings-card">

          <div className="settings-card-header">

            <div className="settings-section-icon purple">
              <Security />
            </div>

            <div>

              <h3>
                Security
              </h3>

              <span>
                Manage your account security.
              </span>

            </div>

          </div>

          <div className="settings-list">

            <div className="setting-row">

              <div className="setting-info">

                <strong>
                  Two-Factor Authentication
                </strong>

                <span>
                  Add an additional layer of
                  protection to your account.
                </span>

              </div>

              <div className="setting-status">

                <CheckCircle />

                Enabled

              </div>

            </div>

            <div className="setting-row">

              <div className="setting-info">

                <strong>
                  Login Alerts
                </strong>

                <span>
                  Receive alerts when a new login
                  is detected.
                </span>

              </div>

              <button
                className={
                  settings.security.loginAlerts
                    ? 'setting-toggle active'
                    : 'setting-toggle'
                }
                onClick={() =>
                  updateSetting(
                    'security',
                    'loginAlerts'
                  )
                }
              >
                <span />
              </button>

            </div>

          </div>

        </div>

      </div>

    </main>
  );
}

export default Settings;