function Login({ formData, onInputChange, onSubmit }) {
  return (
    <div className="login-page">
      <div className="login-background">
        <div className="gradient-orb orb-1"></div>
        <div className="gradient-orb orb-2"></div>
        <div className="gradient-orb orb-3"></div>
      </div>

      <div className="login-container">
        <div className="login-card">
          <form className="login-form" onSubmit={onSubmit}>
            <div className="form-group">
              <label htmlFor="username">電子郵件</label>
              <div className="input-wrapper">
                <input
                  type="email"
                  id="username"
                  name="username"
                  placeholder="name@example.com"
                  value={formData.username}
                  onChange={onInputChange}
                  required
                  autoFocus
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="password">密碼</label>
              <div className="input-wrapper">
                <input
                  type="password"
                  id="password"
                  name="password"
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={onInputChange}
                  required
                />
              </div>
            </div>

            <button className="login-btn" type="submit">
              <span>登入</span>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </button>
          </form>

          <div className="login-footer">
            <p>&copy; 2025 周周 - 元件化 - React 作品實戰冬季班</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;