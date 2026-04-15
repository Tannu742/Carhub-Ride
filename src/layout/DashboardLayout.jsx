import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../features/auth/authSlice';

const navItems = [
  { to: '/overview', label: 'Overview', roles: ['admin', 'driver', 'user'] },
  { to: '/bookings', label: 'Bookings', roles: ['admin', 'driver', 'user'] },
  { to: '/drivers', label: 'Drivers', roles: ['admin', 'driver'] },
  { to: '/rides', label: 'Ride Desk', roles: ['admin', 'driver', 'user'] },
  { to: '/fares', label: 'Fare Center', roles: ['admin', 'user'] },
  { to: '/history', label: 'History', roles: ['admin', 'driver', 'user'] },
];

function DashboardLayout() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);
  const { notifications, liveTick } = useSelector((state) => state.cab);

  const allowedItems = navItems.filter((item) => item.roles.includes(user.role));

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  return (
    <div className="dashboard-shell">
      <aside className="sidebar-panel">
        <div>
          <div className="brand-mark mb-4">
            <span>CabHub</span>
            <small>Urban Ride Control</small>
          </div>
          <div className="glass-card p-3 mb-4">
            <p className="small text-uppercase mb-1">Signed in as</p>
            <h3 className="h5 mb-1">{user.name}</h3>
            <p className="mb-0 text-capitalize">{user.role}</p>
          </div>
          <nav className="nav flex-column gap-2">
            {allowedItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `sidebar-link ${isActive ? 'active' : ''}`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </aside>

      <button type="button" className="btn floating-signout" onClick={handleLogout}>
        Sign out
      </button>

      <main className="content-panel">
        <Outlet />
      </main>
    </div>
  );
}

export default DashboardLayout;
