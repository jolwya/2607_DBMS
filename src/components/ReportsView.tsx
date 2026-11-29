import { useMemo, useState } from 'react';
import type { Book, Member, Transaction } from '../types/library';
import {
  GENRES,
  MEMBERSHIP_TYPES,
  REFERENCE_DATE,
  getTransactionStatus,
} from '../data/seedData';
import { RoleBadge, StatusBadge } from './Badges';

interface ReportsViewProps {
  books: Book[];
  members: Member[];
  transactions: Transaction[];
}

export function ReportsView({ books, members, transactions }: ReportsViewProps) {
  const [selectedMemberId, setSelectedMemberId] = useState<string>(
    members[0]?.member_id ?? '',
  );

  const memberHistory = useMemo(() => {
    return transactions
      .filter((t) => t.member_id === selectedMemberId)
      .sort((a, b) => b.transaction_id - a.transaction_id);
  }, [transactions, selectedMemberId]);

  const genreStats = useMemo(() => {
    return GENRES.map((genre) => {
      const genreBooks = books.filter((b) => b.genre === genre);
      const bookIds = new Set(genreBooks.map((b) => b.book_id));
      const totalLoans = transactions.filter((t) => bookIds.has(t.book_id)).length;
      const availableCopies = genreBooks.reduce((s, b) => s + b.available_copies, 0);
      return {
        genre,
        titles: genreBooks.length,
        availableCopies,
        totalLoans,
      };
    });
  }, [books, transactions]);

  const roleStats = useMemo(() => {
    return MEMBERSHIP_TYPES.map((role) => {
      const roleMembers = members.filter((m) => m.membership_type === role);
      const memberIds = new Set(roleMembers.map((m) => m.member_id));
      const roleTxns = transactions.filter((t) => memberIds.has(t.member_id));
      const overdue = roleTxns.filter(
        (t) => getTransactionStatus(t, REFERENCE_DATE) === 'Overdue',
      ).length;
      return {
        role,
        members: roleMembers.length,
        totalLoans: roleTxns.length,
        overdue,
      };
    });
  }, [members, transactions]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      {/* Borrowing History Report by Member */}
      <div className="card">
        <div className="card-header">
          <div className="card-title-group">
            <h2 id="member-history-caption" className="card-title">
              Borrowing History by Member
            </h2>
          </div>

          <select
            className="select-control"
            aria-label="Select member for borrowing history report"
            value={selectedMemberId}
            onChange={(e) => setSelectedMemberId(e.target.value)}
          >
            {members.map((m) => (
              <option key={m.member_id} value={m.member_id}>
                {m.member_id} — {m.name} ({m.membership_type})
              </option>
            ))}
          </select>
        </div>

        <div
          tabIndex={0}
          role="region"
          aria-labelledby="member-history-caption"
          className="table-wrapper"
        >
          <table className="data-table">
            <thead>
              <tr>
                <th>TXN ID</th>
                <th>Book ID</th>
                <th>Book Title</th>
                <th>Author</th>
                <th>Loan Date</th>
                <th>Due Date</th>
                <th>Return Date</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {memberHistory.length === 0 ? (
                <tr>
                  <td colSpan={8} style={{ textAlign: 'center', padding: 24, color: 'var(--text-muted)' }}>
                    This member has no borrowing history yet.
                  </td>
                </tr>
              ) : (
                memberHistory.map((txn) => {
                  const book = books.find((b) => b.book_id === txn.book_id);
                  const status = getTransactionStatus(txn, REFERENCE_DATE);
                  return (
                    <tr key={txn.transaction_id}>
                      <td className="mono" style={{ fontWeight: 600 }}>
                        #{txn.transaction_id}
                      </td>
                      <td className="mono">{txn.book_id}</td>
                      <td style={{ fontWeight: 600 }}>{book?.title ?? txn.book_id}</td>
                      <td style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
                        {book?.author ?? '—'}
                      </td>
                      <td className="mono">{txn.loan_date}</td>
                      <td className="mono">{txn.due_date}</td>
                      <td className="mono">{txn.return_date ?? '—'}</td>
                      <td>
                        <StatusBadge status={status} />
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      <div className="split-grid" style={{ gridTemplateColumns: '1fr 1fr' }}>
        <div className="card">
          <div className="card-header">
            <h2 id="genre-report-caption" className="card-title">
              Catalog &amp; Circulation by Genre
            </h2>
          </div>
          <div
            tabIndex={0}
            role="region"
            aria-labelledby="genre-report-caption"
            className="table-wrapper"
          >
            <table className="data-table">
              <thead>
                <tr>
                  <th>Genre</th>
                  <th>Titles</th>
                  <th>Avail. Copies</th>
                  <th>Total Loans</th>
                </tr>
              </thead>
              <tbody>
                {genreStats.map((row) => (
                  <tr key={row.genre}>
                    <td style={{ fontWeight: 600 }}>{row.genre}</td>
                    <td className="mono">{row.titles}</td>
                    <td className="mono">{row.availableCopies}</td>
                    <td className="mono">{row.totalLoans}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <h2 id="role-report-caption" className="card-title">
              Borrowing Activity by Membership Type
            </h2>
          </div>
          <div
            tabIndex={0}
            role="region"
            aria-labelledby="role-report-caption"
            className="table-wrapper"
          >
            <table className="data-table">
              <thead>
                <tr>
                  <th>Membership Type</th>
                  <th>Members</th>
                  <th>Total Loans</th>
                  <th>Currently Overdue</th>
                </tr>
              </thead>
              <tbody>
                {roleStats.map((row) => (
                  <tr key={row.role}>
                    <td>
                      <RoleBadge type={row.role} />
                    </td>
                    <td className="mono">{row.members}</td>
                    <td className="mono">{row.totalLoans}</td>
                    <td>
                      {row.overdue > 0 ? (
                        <span className="badge badge-red mono">{row.overdue}</span>
                      ) : (
                        <span className="badge badge-green mono">0</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
