import { useSelector } from 'react-redux';

function RoleGate({ roles, children, fallback }) {
  const role = useSelector((state) => state.auth.user?.role);

  if (!roles.includes(role)) {
    return fallback ?? null;
  }

  return children;
}

export default RoleGate;
