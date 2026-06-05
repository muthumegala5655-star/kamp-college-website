import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import logo from '../../assets/images/logo.png';
import './Login.css';

function Login() {
  const [loginId, setLoginId] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = event => {
    event.preventDefault();
    setError('');

    if (!loginId || !password) {
      setError('Please fill all required fields');
      return;
    }

    const isStaff = loginId.includes('@');
    const userType = isStaff ? 'staff' : 'student';
    const nextRoute = isStaff ? '/staff/dashboard' : '/student/dashboard';

    setLoading(true);
    setTimeout(() => {
      sessionStorage.setItem('userType', userType);
      sessionStorage.setItem('loginId', loginId);
      sessionStorage.setItem('userRole', userType);
      if (isStaff) {
        sessionStorage.setItem('staffEmail', loginId);
      } else {
        sessionStorage.setItem('studentRoll', loginId);
      }
      if (remember) sessionStorage.setItem('rememberUser', 'true');
      setLoading(false);
      navigate(nextRoute);
    }, 600);
  };

  return (
    <div className="login-background">
      <div className="login-shell">
        <div className="login-card">
          <div className="brand-top">
            <img className="college-logo" src={logo} alt="KAMP College Logo" />
            <div>
              <h1>KAMP COLLEGE OF ENGINEERING AND TECHNOLOGY</h1>
              <p className="login-sub">Sign In To Continue</p>
            </div>
          </div>

          <form className="login-form" onSubmit={handleSubmit}>
            <div className="form-heading">
              <h2>Login</h2>
            </div>

            <label>
              Roll Number / Email ID
              <input value={loginId} onChange={e => setLoginId(e.target.value)} placeholder="Enter roll number or email" />
            </label>

            <label>
              Password
              <div className="password-field">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="Enter your password"
                />
                <button type="button" onClick={() => setShowPassword(prev => !prev)}>
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
            </label>

            <div className="login-meta">
              <label className="remember-label">
                <input type="checkbox" checked={remember} onChange={() => setRemember(prev => !prev)} />
                Remember Me
              </label>
              <button type="button" className="forgot-link" onClick={() => alert('Forgot Password UI only.')}>Forgot Password?</button>
            </div>

            {error && <div className="login-error">{error}</div>}

            <button type="submit" className="login-button" disabled={loading}>
              {loading ? 'Signing In...' : 'Login'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Login;
