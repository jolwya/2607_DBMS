import { useMemo, useState } from 'react';
import { CheckCircle2, Plus } from 'lucide-react';
import type {
  Book,
  Member,
  Transaction,
  TransactionStatus,
} from '../types/library';
import {
  REFERENCE_DATE,
  getDaysOverdue,
  getTransactionStatus,
} from '../data/seedData';
import { RoleBadge, StatusBadge } from './Badges';

interface TransactionsViewProps {
  mode: 'all' | 'overdue';
  books: Book[];
  members: Member[];
  transactions: Transaction[];
  onMarkReturned: (transactionId: number) => void;
  onOpenIssueLoan: () => void;
}

export function TransactionsView({
  mode,
  members,
  transactions,
  onMarkReturned,
  onOpenIssueLoan,
}: TransactionsViewProps) {
  const [memberFilter, setMemberFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | TransactionStatus>('all');

  const rows = useMemo(() => {
    return transactions
      .filter((t) => {
        const status = getTransactionStatus(t, REFERENCE_DATE);
        if (mode === 'overdue' && status !== 'Overdue') return false;
        if (mode === 'all' && statusFilter !== 'all' && status !== statusFilter) return false;
        if (memberFilter !== 'all' && t.member_id !== memberFilter) return false;
        return true;
      })
      .sort((a, b) =>
        mode === 'overdue'
          ? getDaysOverdue(b, REFERENCE_DATE) - getDaysOverdue(a, REFERENCE_DATE)
          : b.transaction_id - a.transaction_id,
      );
  }, [transactions, mode, statusFilter, memberFilter]);

  return (
    <div className="card">
      <div className="card-header">
        <div className="card-title-group">
          <h2 id="txn-ledger-caption" className="card-title">
            {mode === 'overdue'
              ? `Overdue Loans Tracker (${rows.length})`
              : 'Transactions'}
          </h2>
          {mode === 'overdue' && (
            <span className="card-subtitle">
              Active unreturned loans past due date as of {REFERENCE_DATE}
            </span>
          )}
        </div>

        <button type="button" className="btn btn-primary" onClick={onOpenIssueLoan}>
          <Plus size={16} aria-hidden="true" />
          <span>Issue New Loan</span>
        </button>
      </div>

      <div className="filter-bar">
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
          <select
            className="select-control"
            aria-label="Filter by member"
            value={memberFilter}
            onChange={(e) => setMemberFilter(e.target.value)}
          >
            <option value="all">All Members</option>
            {members.map((m) => (
              <option key={m.member_id} value={m.member_id}>
                {m.member_id} {m.name}
              </option>
            ))}
          </select>

          {mode === 'all' && (
            <div className="pill-group">
              {(['all', 'Returned', 'Active', 'Overdue'] as const).map((status) => (
                <button
                  key={status}
                  type="button"
                  className={`filter-pill ${statusFilter === status ? 'active' : ''}`}
                  onClick={() => setStatusFilter(status)}
                >
                  {status === 'all' ? 'All' : status}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      <div
        tabIndex={0}
        role="region"
        aria-labelledby="txn-ledger-caption"
        className="table-wrapper table-wrapper-tall"
      >
        <table className="data-table">
          <thead>
            <tr>
              <th>TXN ID</th>
              <th>Member</th>
              {mode === 'overdue' && <th>Contact</th>}
              <th>Book ID</th>
              <th>Loan Date</th>
              <th>Due Date</th>
              {mode === 'overdue' ? <th>Days Overdue</th> : <th>Return Date</th>}
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 ? (
              <tr>
                <td colSpan={9} style={{ textAlign: 'center', padding: 28, color: 'var(--text-muted)' }}>
                  <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                    <CheckCircle2 size={18} color="#16a34a" />
                    <span>No matching {mode === 'overdue' ? 'overdue ' : ''}transactions.</span>
                  </div>
                </td>
              </tr>
            ) : (
              rows.map((txn) => {
                const member = members.find((m) => m.member_id === txn.member_id);
                const status = getTransactionStatus(txn, REFERENCE_DATE);
                const daysOverdue = getDaysOverdue(txn, REFERENCE_DATE);

                return (
                  <tr key={txn.transaction_id}>
                    <td className="mono" style={{ fontWeight: 600 }}>
                      #{txn.transaction_id}
                    </td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
                        <span className="mono" style={{ fontSize: 11.5 }}>
                          {txn.member_id}
                        </span>
                        <span>•</span>
                        <span style={{ fontWeight: 600 }}>{member?.name ?? txn.member_id}</span>
                        {member && <RoleBadge type={member.membership_type} />}
                      </div>
                    </td>
                    {mode === 'overdue' && (
                      <td className="mono">{member?.contact_info ?? '—'}</td>
                    )}
                    <td className="mono" style={{ fontWeight: 600 }}>
                      {txn.book_id}
                    </td>
                    <td className="mono">{txn.loan_date}</td>
                    <td className="mono">{txn.due_date}</td>
                    {mode === 'overdue' ? (
                      <td>
                        <span className="badge badge-red">{daysOverdue} days overdue</span>
                      </td>
                    ) : (
                      <td className="mono">{txn.return_date ?? '—'}</td>
                    )}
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
    </div>
  );
}
