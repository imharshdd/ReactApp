import {
  Person,
  EmailOutlined,
  PhoneOutlined,
  CalendarToday,
  AccountBalance,
  Verified,
  Security,
  NotificationsNone,
  Edit,
  LockOutlined,
  CheckCircle,
} from '@mui/icons-material';

import user from '../data/mockUser';

function Profile() {

  const fullName =
    `${user.profile.firstName} ${user.profile.lastName}`;

  const handleEditProfile = () => {
    alert(
      'Profile editing will be connected to the backend later.'
    );
  };

  return (
    <main className="main-content">

      {/* PAGE HEADER */}

      <div className="page-header">

        <div>

          <h1>
            Profile
          </h1>

          <p>
            Manage your personal information and
            trading account settings.
          </p>

        </div>

      </div>

      {/* PROFILE HEADER */}

      <div className="profile-header-card">

        <div className="profile-header-left">

          <div className="profile-large-avatar">
            {user.profile.firstName.charAt(0)}
            {user.profile.lastName.charAt(0)}
          </div>

          <div className="profile-header-info">

            <div className="profile-name-row">

              <h2>
                {fullName}
              </h2>

              <span className="verified-badge">
                <Verified />
                Verified
              </span>

            </div>

            <p>
              {user.profile.email}
            </p>

            <span className="profile-account-type">
              {user.account.accountType} Trading Account
            </span>

          </div>

        </div>

        <button
          className="edit-profile-button"
          onClick={handleEditProfile}
        >
          <Edit />
          Edit Profile
        </button>

      </div>

      {/* PROFILE GRID */}

      <div className="profile-grid">

        {/* PERSONAL INFORMATION */}

        <div className="profile-card">

          <div className="profile-card-header">

            <div className="profile-card-title">

              <div className="profile-section-icon blue">
                <Person />
              </div>

              <div>

                <h3>
                  Personal Information
                </h3>

                <span>
                  Your basic account information
                </span>

              </div>

            </div>

          </div>

          <div className="profile-fields">

            <div className="profile-field">

              <span>
                Full Name
              </span>

              <strong>
                {fullName}
              </strong>

            </div>

            <div className="profile-field">

              <span>
                Email Address
              </span>

              <div className="profile-field-value">

                <EmailOutlined />

                <strong>
                  {user.profile.email}
                </strong>

              </div>

            </div>

            <div className="profile-field">

              <span>
                Phone Number
              </span>

              <div className="profile-field-value">

                <PhoneOutlined />

                <strong>
                  {user.profile.phone}
                </strong>

              </div>

            </div>

            <div className="profile-field">

              <span>
                Date of Birth
              </span>

              <div className="profile-field-value">

                <CalendarToday />

                <strong>
                  {user.profile.dateOfBirth}
                </strong>

              </div>

            </div>

          </div>

        </div>

        {/* TRADING ACCOUNT */}

        <div className="profile-card">

          <div className="profile-card-header">

            <div className="profile-card-title">

              <div className="profile-section-icon purple">
                <AccountBalance />
              </div>

              <div>

                <h3>
                  Trading Account
                </h3>

                <span>
                  Your trading account details
                </span>

              </div>

            </div>

          </div>

          <div className="profile-fields">

            <div className="profile-field">

              <span>
                Account ID
              </span>

              <strong className="account-id">
                {user.account.accountId}
              </strong>

            </div>

            <div className="profile-field">

              <span>
                Account Type
              </span>

              <strong>
                {user.account.accountType}
              </strong>

            </div>

            <div className="profile-field">

              <span>
                KYC Status
              </span>

              <span className="kyc-status">

                <CheckCircle />

                {user.account.kycStatus}

              </span>

            </div>

            <div className="profile-field">

              <span>
                Account Created
              </span>

              <strong>
                {user.account.accountCreated}
              </strong>

            </div>

          </div>

        </div>

        {/* TRADING PREFERENCES */}

        <div className="profile-card">

          <div className="profile-card-header">

            <div className="profile-card-title">

              <div className="profile-section-icon green">
                <AccountBalance />
              </div>

              <div>

                <h3>
                  Trading Preferences
                </h3>

                <span>
                  Customize your trading experience
                </span>

              </div>

            </div>

          </div>

          <div className="profile-fields">

            <div className="profile-field">

              <span>
                Default Exchange
              </span>

              <strong>
                {user.preferences.defaultExchange}
              </strong>

            </div>

            <div className="profile-field">

              <span>
                Default Order Type
              </span>

              <strong>
                {user.preferences.defaultOrderType}
              </strong>

            </div>

            <div className="profile-toggle-row">

              <div className="profile-field-value">

                <NotificationsNone />

                <div>

                  <strong>
                    Market Alerts
                  </strong>

                  <span>
                    Receive market movement alerts
                  </span>

                </div>

              </div>

              <div
                className={
                  user.preferences.marketAlerts
                    ? 'toggle active'
                    : 'toggle'
                }
              >
                <div className="toggle-circle" />
              </div>

            </div>

            <div className="profile-toggle-row">

              <div className="profile-field-value">

                <NotificationsNone />

                <div>

                  <strong>
                    Order Notifications
                  </strong>

                  <span>
                    Get notified about order updates
                  </span>

                </div>

              </div>

              <div
                className={
                  user.preferences.orderNotifications
                    ? 'toggle active'
                    : 'toggle'
                }
              >
                <div className="toggle-circle" />
              </div>

            </div>

          </div>

        </div>

        {/* SECURITY */}

        <div className="profile-card">

          <div className="profile-card-header">

            <div className="profile-card-title">

              <div className="profile-section-icon orange">
                <Security />
              </div>

              <div>

                <h3>
                  Security
                </h3>

                <span>
                  Protect your trading account
                </span>

              </div>

            </div>

          </div>

          <div className="profile-fields">

            <div className="profile-security-row">

              <div className="profile-field-value">

                <LockOutlined />

                <div>

                  <strong>
                    Password
                  </strong>

                  <span>
                    Last changed{' '}
                    {user.security.lastPasswordChange}
                  </span>

                </div>

              </div>

              <button
                className="security-button"
                onClick={() =>
                  alert(
                    'Password change will be implemented later.'
                  )
                }
              >
                Change
              </button>

            </div>

            <div className="profile-security-row">

              <div className="profile-field-value">

                <Security />

                <div>

                  <strong>
                    Two-Factor Authentication
                  </strong>

                  <span>
                    Additional account protection
                  </span>

                </div>

              </div>

              <span className="security-enabled">
                Enabled
              </span>

            </div>

          </div>

        </div>

      </div>

    </main>
  );
}

export default Profile;