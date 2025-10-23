import { Outlet } from 'react-router-dom';
import ModeToggle from '../shared/ModeToggle';
import './AppShell.css';

function AppShell() {
  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="header-content">
          <h1 className="app-title">🌸 Bloomboard</h1>
          <ModeToggle />
        </div>
      </header>
      <main className="app-main">
        <Outlet />
      </main>
    </div>
  );
}

export default AppShell;

