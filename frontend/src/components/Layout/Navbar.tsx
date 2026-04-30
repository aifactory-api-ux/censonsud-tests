import React from 'react';
import { UserOut } from '../../types/user';

interface NavbarProps {
  user: UserOut | null;
  onLogout: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ user, onLogout }) => {
  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <a href="/">CensonSud Tests</a>
      </div>
      <div className="navbar-links">
        {user ? (
          <>
            <span className="user-greeting">Hello, {user.full_name}</span>
            <a href="/tests">Tests</a>
            <button onClick={onLogout}>Logout</button>
          </>
        ) : (
          <>
            <a href="/login">Login</a>
            <a href="/register">Register</a>
          </>
        )}
      </div>
    </nav>
  );
};
