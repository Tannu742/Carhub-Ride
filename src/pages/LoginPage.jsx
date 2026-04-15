import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Navigate } from 'react-router-dom';
import { clearError, login } from '../features/auth/authSlice';

const demoAccounts = [
  { role: 'Admin', email: 'admin@cabhub.com', password: 'admin123' },
  { role: 'Driver', email: 'driver@cabhub.com', password: 'driver123' },
  { role: 'User', email: 'user@cabhub.com', password: 'user123' },
];

function LoginPage() {
  const dispatch = useDispatch();
  const { isAuthenticated, error } = useSelector((state) => state.auth);
  const [form, setForm] = useState({
    email: 'admin@cabhub.com',
    password: 'admin123',
  });

  useEffect(() => {
    dispatch(clearError());
  }, [dispatch]);

  if (isAuthenticated) {
    return <Navigate to="/overview" replace />;
  }

  const handleSubmit = (event) => {
    event.preventDefault();
    dispatch(login(form));
  };

  return (
    <div className="login-shell">
      <div className="login-card">
        <div className="row g-0">
          <div className="col-lg-7 onboarding-panel">
            <div className="onboarding-copy">
              <span className="section-eyebrow">Welcome to CabHub</span>
              <h1 className="display-5 fw-bold mt-3">A cab-booking dashboard built for rider flow.</h1>
              <p className="onboarding-text mt-3">
                Riders book trips, nearby drivers get notified, accepted rides start instantly, and completed trips flow into payment and booking history.
              </p>
            </div>

            <div className="onboarding-grid">
              <div className="onboarding-showcase">
                <div className="showcase-card pulse-card">
                  <span className="mini-label">Live flow</span>
                  <h3>User books ride</h3>
                  <p>Request goes out to nearby available drivers automatically.</p>
                </div>
                <div className="showcase-card shift-card">
                  <span className="mini-label">Driver actions</span>
                  <h3>Accept or reject</h3>
                  <p>Accepted rides move into started and completed states with payment tracking.</p>
                </div>
              </div>

              <div className="demo-card-wrap">
                {demoAccounts.map((account, index) => (
                  <div key={account.role} className="demo-role-card" style={{ animationDelay: `${index * 0.08}s` }}>
                    <strong>{account.role}</strong>
                    <div className="small">{account.email}</div>
                    <div className="small">{account.password}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="col-lg-5 onboarding-form-panel">
            <div className="onboarding-form-card">
              <h2 className="h3 fw-bold mb-2" style={{color:"#5b3113"}}>Sign in to explore</h2>
              <p className="text-secondary mb-4">Use one of the demo roles to explore the ride-booking workflow.</p>
              <form onSubmit={handleSubmit} className="d-grid gap-3">
                <div>
                  <label htmlFor="email" className="form-label">Email</label>
                  <input
                    id="email"
                    type="email"
                    className="form-control form-control-lg light-input"
                    value={form.email}
                    onChange={(event) => setForm({ ...form, email: event.target.value })}
                  />
                </div>
                <div>
                  <label htmlFor="password" className="form-label">Password</label>
                  <input
                    id="password"
                    type="password"
                    className="form-control form-control-lg light-input"
                    value={form.password}
                    onChange={(event) => setForm({ ...form, password: event.target.value })}
                  />
                </div>
                {error ? <div className="alert alert-danger mb-0">{error}</div> : null}
                <button type="submit" className="btn light-cta-btn btn-lg">Access Dashboard</button>
              </form>
            </div>
            <div className="onboarding-float-shape shape-one" />
            <div className="onboarding-float-shape shape-two" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;
