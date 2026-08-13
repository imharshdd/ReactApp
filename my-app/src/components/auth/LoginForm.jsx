import { useState } from 'react';
import {
  Visibility,
  VisibilityOff,
  EmailOutlined,
  LockOutlined,
} from '@mui/icons-material';

function LoginForm({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();

    setError('');

    if (!email || !password) {
      setError('Please enter your email and password.');
      return;
    }

    if (
      email === 'trader@tradex.com' &&
      password === 'password123'
    ) {
      onLogin({
        email,
        rememberMe,
      });

      return;
    }

    setError('Invalid email or password.');
  };

  return (
    <form className="login-form" onSubmit={handleSubmit}>

      <div className="form-group">

        <label htmlFor="email">
          Email address
        </label>

        <div className="input-wrapper">

          <EmailOutlined className="input-icon" />

          <input
            id="email"
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            autoComplete="email"
          />

        </div>

      </div>

      <div className="form-group">

        <div className="password-label-row">

          <label htmlFor="password">
            Password
          </label>

          <button
            type="button"
            className="forgot-password"
            onClick={() => {
              alert('Password reset functionality will be added later.');
            }}
          >
            Forgot password?
          </button>

        </div>

        <div className="input-wrapper">

          <LockOutlined className="input-icon" />

          <input
            id="password"
            type={showPassword ? 'text' : 'password'}
            placeholder="Enter your password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            autoComplete="current-password"
          />

          <button
            type="button"
            className="password-toggle"
            onClick={() => setShowPassword((previous) => !previous)}
            aria-label={
              showPassword
                ? 'Hide password'
                : 'Show password'
            }
          >
            {showPassword ? (
              <VisibilityOff />
            ) : (
              <Visibility />
            )}
          </button>

        </div>

      </div>

      <div className="remember-row">

        <label className="remember-label">

          <input
            type="checkbox"
            checked={rememberMe}
            onChange={(event) =>
              setRememberMe(event.target.checked)
            }
          />

          <span>Remember me</span>

        </label>

      </div>

      {error && (
        <div className="login-error">
          {error}
        </div>
      )}

      <button
        type="submit"
        className="login-button"
      >
        Sign in
      </button>

    </form>
  );
}

export default LoginForm;