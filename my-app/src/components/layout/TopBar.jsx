import {
  Search,
  NotificationsNone,
  KeyboardArrowDown,
} from '@mui/icons-material';

function TopBar() {
  return (
    <header className="topbar">

      <div className="topbar-left">
        <div className="search-container">
          <Search className="search-icon" />

          <input
            type="text"
            placeholder="Search stocks, ETFs, indices..."
          />

          <span className="search-shortcut">
            /
          </span>
        </div>
      </div>

      <div className="topbar-right">

        <button className="icon-button">
          <NotificationsNone />
          <span className="notification-dot"></span>
        </button>

        <div className="user-profile">

          <div className="user-avatar">
            JD
          </div>

          <div className="user-info">
            <span className="user-name">
              John Doe
            </span>

            <span className="user-role">
              Investor
            </span>
          </div>

          <KeyboardArrowDown className="dropdown-icon" />

        </div>

      </div>

    </header>
  );
}

export default TopBar;