import LoginForm from '../components/auth/LoginForm';

function Login({ onLogin }) {
  return (
    <div className="login-page">

      <div className="login-left">

        <div className="login-brand">

          <div className="login-logo">
            T
          </div>

          <span>TradeX</span>

        </div>

        <div className="login-content">

          <span className="login-eyebrow">
            SMARTER TRADING
          </span>

          <h1>
            Trade smarter.
            <br />
            Invest with confidence.
          </h1>

          <p>
            Access global markets, track your portfolio,
            and manage your investments from one powerful
            trading platform.
          </p>

          <div className="login-features">

            <div className="login-feature">
              <div className="feature-icon">
                ↗
              </div>

              <div>
                <strong>
                  Real-time market insights
                </strong>

                <span>
                  Stay ahead with live market data.
                </span>
              </div>
            </div>

            <div className="login-feature">
              <div className="feature-icon">
                ✓
              </div>

              <div>
                <strong>
                  Simple portfolio management
                </strong>

                <span>
                  Track your investments in one place.
                </span>
              </div>
            </div>

            <div className="login-feature">
              <div className="feature-icon">
                $
              </div>

              <div>
                <strong>
                  Trade global markets
                </strong>

                <span>
                  Access stocks, ETFs and indices.
                </span>
              </div>
            </div>

          </div>

        </div>

        <div className="login-footer">
          © 2026 TradeX. All rights reserved.
        </div>

      </div>

      <div className="login-right">

        <div className="login-card">

          <div className="login-card-header">

            <h2>
              Welcome back
            </h2>

            <p>
              Sign in to access your trading dashboard.
            </p>

          </div>

          <LoginForm onLogin={onLogin} />

          <div className="login-divider">
            <span>OR</span>
          </div>

          <button
            type="button"
            className="demo-button"
            onClick={() => {
              onLogin({
                email: 'demo@tradex.com',
                rememberMe: false,
              });
            }}
          >
            Continue with demo account
          </button>

          <p className="signup-text">
            Don't have an account?{' '}
            <button
              type="button"
              onClick={() =>
                alert('Registration will be added later.')
              }
            >
              Create an account
            </button>
          </p>

        </div>

      </div>

    </div>
  );
}

export default Login;