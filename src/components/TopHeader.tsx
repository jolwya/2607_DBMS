import { Plus, Search, X } from 'lucide-react';
import type { NavView } from '../types/library';

interface TopHeaderProps {
  activeView: NavView;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onOpenIssueLoan: () => void;
}

const VIEW_TITLES: Record<NavView, string> = {
  dashboard: 'Dashboard',
  books: 'Book Catalog',
  members: 'Members Directory',
  transactions: 'Transactions',
  reports: 'Reports',
};

export function TopHeader({
  activeView,
  searchQuery,
  onSearchChange,
  onOpenIssueLoan,
}: TopHeaderProps) {
  const showBookSearch = activeView === 'books';

  return (
    <header className="top-header">
      <div className="header-title-group">
        <h1 className="header-title">{VIEW_TITLES[activeView]}</h1>
        <div className="header-subtitle">Library Management System</div>
      </div>

      <div className="header-actions">
        {showBookSearch && (
          <div className="global-search-wrap">
            <Search size={15} className="global-search-icon" aria-hidden="true" />
            <input
              type="search"
              className="global-search-input"
              placeholder="Search by title or author..."
              aria-label="Search books by title or author"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
            />
            {searchQuery && (
              <button
                type="button"
                className="global-search-clear"
                aria-label="Clear search"
                onClick={() => onSearchChange('')}
              >
                <X size={14} />
              </button>
            )}
          </div>
        )}

        <button
          type="button"
          className="btn btn-primary"
          onClick={onOpenIssueLoan}
        >
          <Plus size={16} aria-hidden="true" />
          <span>Issue New Loan</span>
        </button>
      </div>
    </header>
  );
}
