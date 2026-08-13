import {
  Dashboard,
  ShowChart,
  AccountBalanceWallet,
  ReceiptLong,
  Person,
  Settings as SettingsIcon,
  Logout,
} from '@mui/icons-material';

function Sidebar({
  activePage,
  onNavigate,
  onLogout,
}) {

  const handleNavigation = (
    event,
    page
  ) => {

    event.preventDefault();

    onNavigate(page);
  };

  return (
    <aside className="sidebar">

      <div className="sidebar-logo">

        <div className="logo-icon">
          T
        </div>

        <span>
          TradeX
        </span>

      </div>

      <nav className="sidebar-navigation">

        <div className="navigation-section">

          <span className="navigation-title">
            MENU
          </span>

          <a
            href="#"
            className={
              activePage === 'dashboard'
                ? 'navigation-item active'
                : 'navigation-item'
            }
            onClick={(event) =>
              handleNavigation(
                event,
                'dashboard'
              )
            }
          >
            <Dashboard />

            <span>
              Dashboard
            </span>

          </a>

          <a
            href="#"
            className={
              activePage === 'markets'
                ? 'navigation-item active'
                : 'navigation-item'
            }
            onClick={(event) =>
              handleNavigation(
                event,
                'markets'
              )
            }
          >
            <ShowChart />

            <span>
              Markets
            </span>

          </a>

          <a
            href="#"
            className={
              activePage === 'portfolio'
                ? 'navigation-item active'
                : 'navigation-item'
            }
            onClick={(event) =>
              handleNavigation(event, 'portfolio')
            }
          >
            <AccountBalanceWallet />
            <span>Portfolio</span>
          </a>

          <a
            href="#"
            className={
              activePage === 'orders'
                ? 'navigation-item active'
                : 'navigation-item'
            }
            onClick={(event) =>
              handleNavigation(
                event,
                'orders'
              )
            }
          >
            <ReceiptLong />

            <span>
              Orders
            </span>
          </a>


          <a
            href="#"
            className={
              activePage === 'profile'
                ? 'navigation-item active'
                : 'navigation-item'
            }
            onClick={(event) =>
              handleNavigation(
                event,
                'profile'
              )
            }
          >
            <Person />

            <span>
              Profile
            </span>
          </a>

          <a
            href="#"
            className={
              activePage === 'settings'
                ? 'navigation-item active'
                : 'navigation-item'
            }
            onClick={(event) =>
              handleNavigation(event, 'settings')
            }
          >
            <SettingsIcon />
            <span>Settings</span>
          </a>

        </div>

        <div className="navigation-section">

          <span className="navigation-title">
            ACCOUNT
          </span>

          <a
            href="#"
            className="navigation-item"
            onClick={(event) =>
              event.preventDefault()
            }
          >
            <Person />

            <span>
              Profile
            </span>

          </a>

          <a
            href="#"
            className="navigation-item"
            onClick={(event) =>
              event.preventDefault()
            }
          >
            <SettingsIcon />

            <span>
              Settings
            </span>

          </a>

        </div>

      </nav>

      <div className="sidebar-bottom">

        <a
          href="#"
          className="navigation-item logout"
          onClick={(event) => {

            event.preventDefault();

            onLogout();

          }}
        >
          <Logout />

          <span>
            Logout
          </span>

        </a>

      </div>

    </aside>
  );
}

export default Sidebar;