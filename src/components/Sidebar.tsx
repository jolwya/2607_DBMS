import {
  BarChart3,
  BookOpen,
  LayoutDashboard,
  LogOut,
  Repeat,
  Users,
} from 'lucide-react';
import type { NavView } from '../types/library';

interface SidebarProps {
  activeView: NavView;
  onSelectView: (view: NavView) => void;
  onLogout: () => void;
}

const NAV_ITEMS: { id: NavView; label: string; icon: typeof LayoutDashboard }[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'books', label: 'Book Catalog', icon: BookOpen },
  { id: 'members', label: 'Members Directory', icon: Users },
  { id: 'transactions', label: 'Transactions', icon: Repeat },
  { id: 'reports', label: 'Reports', icon: BarChart3 },
];

export function Sidebar({
  activeView,
  onSelectView,
  onLogout,
}: SidebarProps) {
  return (
    <aside className="sidebar" aria-label="Primary navigation">
      <div className="sidebar-brand">
        <div className="sidebar-brand-text">
          <div className="sidebar-brand-title">UST Library</div>
          <div className="sidebar-brand-sub">ICS2607 | Group #5</div>
        </div>
      </div>

      <nav className="sidebar-nav">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeView === item.id;
          return (
            <button
              key={item.id}
              type="button"
              className={`nav-item ${isActive ? 'active' : ''}`}
              onClick={() => onSelectView(item.id)}
              aria-current={isActive ? 'page' : undefined}
            >
              <span className="nav-item-left">
                <Icon size={17} aria-hidden="true" />
                <span className="nav-item-label">{item.label}</span>
              </span>
            </button>
          );
        })}
      </nav>

      <div className="sidebar-footer">
        <div className="profile-card">
          <div className="profile-info">
            <div className="profile-avatar" aria-hidden="true">
              ML
            </div>
            <div className="profile-text">
              <div className="profile-name">Maria Cecilia D. Lobo</div>
              <div className="profile-role">L-0001 • Librarian</div>
            </div>
          </div>
          <button type="button" className="logout-btn" onClick={onLogout}>
            <LogOut size={14} aria-hidden="true" />
            <span className="logout-text">Logout</span>
          </button>
        </div>
      </div>
    </aside>
  );
}
