import { useMemo, useState } from 'react';
import type {
  Book,
  FormatType,
  Genre,
  Member,
  Transaction,
  TransactionStatus,
} from '../types/library';
import {
  GENRES,
  REFERENCE_DATE,
  getTransactionStatus,
} from '../data/seedData';
import {
  CopiesBadge,
  FormatBadge,
  RoleBadge,
  StatusBadge,
} from './Badges';

interface DashboardOverviewProps {
  books: Book[];
  members: Member[];
  transactions: Transaction[];
  onIssueLoanForBook: (bookId: string) => void;
  onMarkReturned: (transactionId: number) => void;
}

type BookFilterPill = 'all' | 'available' | FormatType;

export function DashboardOverview({
  books,
  members,
  transactions,
  onIssueLoanForBook,
  onMarkReturned,
}: DashboardOverviewProps) {
  const [bookPill, setBookPill] = useState<BookFilterPill>('all');
  const [genreFilter, setGenreFilter] = useState<'all' | Genre>('all');
  const [memberFilter, setMemberFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | TransactionStatus>('all');

  const filteredBooks = useMemo(() => {
    return books.filter((b) => {
      if (bookPill === 'available' && b.available_copies <= 0) return false;
      if (bookPill === 'Print' && b.format_type !== 'Print') return false;
      if (bookPill === 'Digital' && b.format_type !== 'Digital') return false;
      if (genreFilter !== 'all' && b.genre !== genreFilter) return false;
      return true;
    });
  }, [books, bookPill, genreFilter]);

  const filteredTransactions = useMemo(() => {
    return transactions
      .filter((t) => {
        if (memberFilter !== 'all' && t.member_id !== memberFilter) return false;
        const status = getTransactionStatus(t, REFERENCE_DATE);
        if (statusFilter !== 'all' && status !== statusFilter) return false;
        return true;
      })
      .sort((a, b) => b.transaction_id - a.transaction_id);
  }, [transactions, memberFilter, statusFilter]);

  return (
    <>
      <section className="card" aria-label="Book catalog">
        <div className="card-header">
          <div className="card-title-group">
            <h2 id="inventory-table-caption" className="card-title">
              Book Catalog
            </h2>
          </div>
        </div>

        <div className="filter-bar">
          <div className="pill-group" role="group" aria-label="Filter books by availability or format">
            <button
              type="button"
              className={`filter-pill ${bookPill === 'all' ? 'active' : ''}`}
              onClick={() => setBookPill('all')}
            >
              All ({books.length})
            </button>
            <button
              type="button"
              className={`filter-pill ${bookPill === 'available' ? 'active' : ''}`}
              onClick={() => setBookPill('available')}
            >
              Available Only
            </button>
            <button
              type="button"
              className={`filter-pill ${bookPill === 'Print' ? 'active' : ''}`}
              onClick={() => setBookPill('Print')}
            >
              Print
            </button>
            <button
              type="button"
              className={`filter-pill ${bookPill === 'Digital' ? 'active' : ''}`}
              onClick={() => setBookPill('Digital')}
            >
              Digital
            </button>
          </div>

          <select
            className="select-control"
            aria-label="Filter by genre"
            value={genreFilter}
            onChange={(e) => setGenreFilter(e.target.value as 'all' | Genre)}
          >
            <option value="all">All Genres</option>
            {GENRES.map((g) => (
              <option key={g} value={g}>
                {g}
              </option>
            ))}
          </select>
        </div>

        <div
          tabIndex={0}
          role="region"
          aria-labelledby="inventory-table-caption"
          className="table-wrapper"
        >
          <table className="data-table">
            <thead>
              <tr>
                <th>Book ID</th>
                <th>Title &amp; Author</th>
                <th>ISBN</th>
                <th>Genre</th>
                <th>Format</th>
                <th>Published</th>
                <th>Available Copies</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredBooks.map((book) => (
                <tr key={book.book_id}>
                  <td className="mono" style={{ fontWeight: 600 }}>
                    {book.book_id}
                  </td>
                  <td style={{ minWidth: 210 }}>
                    <div style={{ fontWeight: 600, color: 'var(--text-primary)' }}>
                      {book.title}
                    </div>
                    <div style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>
                      {book.author}
                    </div>
                  </td>
                  <td className="mono" style={{ fontSize: 11.5, color: 'var(--text-secondary)' }}>
                    {book.isbn}
                  </td>
                  <td style={{ fontSize: 12 }}>{book.genre}</td>
                  <td>
                    <FormatBadge format={book.format_type} />
                  </td>
                  <td className="mono">{book.publication_date}</td>
                  <td>
                    <CopiesBadge copies={book.available_copies} />
                  </td>
                  <td>
                    <button
                      type="button"
                      className="btn btn-sm btn-primary"
                      disabled={book.available_copies <= 0}
                      onClick={() => onIssueLoanForBook(book.book_id)}
                    >
                      Issue Loan
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="card" aria-label="Transactions">
        <div className="card-header">
          <div className="card-title-group">
            <h2 id="transactions-table-caption" className="card-title">
              Transactions
            </h2>
          </div>
        </div>

        <div className="filter-bar">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
            <select
              className="select-control"
              aria-label="Filter transactions by member"
              value={memberFilter}
              onChange={(e) => setMemberFilter(e.target.value)}
            >
              <option value="all">All Members ({members.length})</option>
              {members.map((m) => (
                <option key={m.member_id} value={m.member_id}>
                  {m.member_id} {m.name}
                </option>
              ))}
            </select>

            <div className="pill-group" role="group" aria-label="Filter transactions by status">
              {(['all', 'Returned', 'Active', 'Overdue'] as const).map((status) => (
                <button
                  key={status}
                  type="button"
                  className={`filter-pill ${statusFilter === status ? 'active' : ''}`}
                  onClick={() => setStatusFilter(status)}
                >
                  {status === 'all' ? 'All Statuses' : status}
                </button>
              ))}
            </div>
          </div>

          <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>
            Showing {filteredTransactions.length} of {transactions.length} records
          </span>
        </div>

        <div
          tabIndex={0}
          role="region"
          aria-labelledby="transactions-table-caption"
          className="table-wrapper"
        >
          <table className="data-table">
            <thead>
              <tr>
                <th>TXN ID</th>
                <th>Member</th>
                <th>Book ID</th>
                <th>Loan Date</th>
                <th>Due Date</th>
                <th>Return Date</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredTransactions.length === 0 ? (
                <tr>
                  <td colSpan={8} style={{ textAlign: 'center', padding: 24, color: 'var(--text-muted)' }}>
                    No transactions match the selected filters.
                  </td>
                </tr>
              ) : (
                filteredTransactions.map((txn) => {
                  const member = members.find((m) => m.member_id === txn.member_id);
                  const status = getTransactionStatus(txn, REFERENCE_DATE);

                  return (
                    <tr key={txn.transaction_id}>
                      <td className="mono" style={{ fontWeight: 600 }}>
                        #{txn.transaction_id}
                      </td>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
                          <span className="mono" style={{ fontSize: 11.5, color: 'var(--text-secondary)' }}>
                            {txn.member_id}
                          </span>
                          <span>•</span>
                          <span style={{ fontWeight: 500 }}>{member?.name ?? txn.member_id}</span>
                          {member && <RoleBadge type={member.membership_type} />}
                        </div>
                      </td>
                      <td className="mono" style={{ fontWeight: 600 }}>
                        {txn.book_id}
                      </td>
                      <td className="mono">{txn.loan_date}</td>
                      <td className="mono">{txn.due_date}</td>
                      <td className="mono">{txn.return_date ?? '—'}</td>
                      <td>
                        <StatusBadge status={status} />
                      </td>
                      <td>
                        {txn.return_date === null ? (
                          <button
                            type="button"
                            className="btn btn-sm btn-secondary"
                            onClick={() => onMarkReturned(txn.transaction_id)}
                          >
                            Mark Returned
                          </button>
                        ) : (
                          <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>Completed</span>
                        )}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
