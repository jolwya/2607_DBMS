import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { AlertTriangle, Calendar, X } from 'lucide-react';
import type { Book, Member, Transaction } from '../types/library';
import {
  REFERENCE_DATE,
  addDaysToIsoDate,
  getDaysOverdue,
  getLoanDurationDays,
} from '../data/seedData';
import { RoleBadge } from './Badges';

interface IssueLoanModalProps {
  isOpen: boolean;
  preselectedBookId: string | null;
  books: Book[];
  members: Member[];
  transactions: Transaction[];
  onClose: () => void;
  onIssueLoan: (bookId: string, memberId: string, loanDate: string, dueDate: string) => void;
}

export function IssueLoanModal({
  isOpen,
  preselectedBookId,
  books,
  members,
  transactions,
  onClose,
  onIssueLoan,
}: IssueLoanModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const [bookId, setBookId] = useState<string>('');
  const [memberId, setMemberId] = useState<string>('');
  const [loanDate, setLoanDate] = useState<string>(REFERENCE_DATE);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen) {
      const firstAvailable = books.find((b) => b.available_copies > 0);
      setBookId(preselectedBookId || firstAvailable?.book_id || '');
      setMemberId(members[0]?.member_id || '');
      setLoanDate(REFERENCE_DATE);
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [isOpen, preselectedBookId, books, members]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;

    let pressedOutside = false;
    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };

    const onDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const onUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) {
        dialog.close();
      }
    };

    dialog.addEventListener('pointerdown', onDown);
    dialog.addEventListener('pointerup', onUp);
    return () => {
      dialog.removeEventListener('pointerdown', onDown);
      dialog.removeEventListener('pointerup', onUp);
    };
  }, []);

  const selectedBook = useMemo(
    () => books.find((b) => b.book_id === bookId) || null,
    [books, bookId],
  );

  const selectedMember = useMemo(
    () => members.find((m) => m.member_id === memberId) || null,
    [members, memberId],
  );

  // Business Rule: All members can borrow only ONE book at a time (and cannot borrow while having any unreturned/overdue book)
  const activeLoansForMember = useMemo(() => {
    if (!selectedMember) return [];
    return transactions.filter(
      (t) => t.member_id === selectedMember.member_id && t.return_date === null,
    );
  }, [selectedMember, transactions]);

  const isMemberBlocked = activeLoansForMember.length > 0;
  const isBookUnavailable = !selectedBook || selectedBook.available_copies <= 0;

  const calculatedDueDate = useMemo(() => {
    if (!selectedMember || !loanDate) return '';
    return addDaysToIsoDate(loanDate, getLoanDurationDays(selectedMember.membership_type));
  }, [selectedMember, loanDate]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isMemberBlocked || isBookUnavailable || !selectedMember || !selectedBook) return;
    onIssueLoan(selectedBook.book_id, selectedMember.member_id, loanDate, calculatedDueDate);
    onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      className="app-dialog"
      aria-labelledby={titleId}
      {...({ closedby: 'any' } as Record<string, string>)}
      onClose={() => {
        if (dialogRef.current) dialogRef.current.returnValue = '';
        onClose();
      }}
    >
      <div className="dialog-header">
        <h1 id={titleId} className="dialog-title">
          Issue New Book Loan
        </h1>
        <button
          type="button"
          className="dialog-close"
          aria-label="Close modal"
          onClick={() => dialogRef.current?.close()}
        >
          <X size={18} />
        </button>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="dialog-body">
          <div className="form-field">
            <label htmlFor="loan-book-select" className="form-label">
              Select Book
            </label>
            <select
              id="loan-book-select"
              className="form-select"
              value={bookId}
              onChange={(e) => setBookId(e.target.value)}
              required
              autoFocus
            >
              {books.map((b) => (
                <option
                  key={b.book_id}
                  value={b.book_id}
                  disabled={b.available_copies <= 0}
                >
                  [{b.book_id}] {b.title} ({b.available_copies} avail. • {b.format_type})
                </option>
              ))}
            </select>
            {isBookUnavailable && (
              <div className="warning-banner" role="alert">
                <AlertTriangle size={16} style={{ flexShrink: 0, marginTop: 2 }} />
                <span>Selected book has 0 available copies and cannot be borrowed.</span>
              </div>
            )}
          </div>

          <div className="form-field">
            <label htmlFor="loan-member-select" className="form-label">
              Select Member
            </label>
            <select
              id="loan-member-select"
              className="form-select"
              value={memberId}
              onChange={(e) => setMemberId(e.target.value)}
              required
            >
              {members.map((m) => {
                const hasActive = transactions.some(
                  (t) => t.member_id === m.member_id && t.return_date === null,
                );
                return (
                  <option key={m.member_id} value={m.member_id}>
                    {m.member_id} — {m.name} ({m.membership_type})
                    {hasActive ? ' [HAS ACTIVE LOAN]' : ''}
                  </option>
                );
              })}
            </select>
          </div>

          {selectedMember && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12.5 }}>
              <span style={{ color: 'var(--text-secondary)' }}>Member Role:</span>
              <RoleBadge type={selectedMember.membership_type} />
              <span style={{ color: 'var(--text-muted)' }}>
                Loan period: {getLoanDurationDays(selectedMember.membership_type)} days
              </span>
            </div>
          )}

          {isMemberBlocked && (
            <div className="warning-banner" role="alert">
              <AlertTriangle size={18} style={{ flexShrink: 0, marginTop: 1 }} />
              <div>
                <div style={{ fontWeight: 700, marginBottom: 4 }}>
                  Borrowing Restricted: Member can only borrow one book at a time
                </div>
                <ul style={{ margin: 0, paddingLeft: 16 }}>
                  {activeLoansForMember.map((t) => {
                    const b = books.find((bk) => bk.book_id === t.book_id);
                    const daysOver = getDaysOverdue(t, REFERENCE_DATE);
                    return (
                      <li key={t.transaction_id}>
                        <span className="mono">TXN #{t.transaction_id}</span> — {b?.title ?? t.book_id}{' '}
                        {daysOver > 0
                          ? `(${daysOver} days overdue, due ${t.due_date})`
                          : `(currently borrowed, due ${t.due_date})`}
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          )}

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <div className="form-field">
              <label htmlFor="loan-date-input" className="form-label">
                Loan Date
              </label>
              <input
                id="loan-date-input"
                type="date"
                className="form-input mono"
                value={loanDate}
                onChange={(e) => setLoanDate(e.target.value)}
                required
              />
            </div>

            <div className="form-field">
              <label htmlFor="due-date-display" className="form-label">
                Auto-Calculated Due Date
              </label>
              <div
                id="due-date-display"
                className="info-banner mono"
                style={{ height: 36, padding: '0 10px' }}
              >
                <span>{calculatedDueDate}</span>
                <Calendar size={14} aria-hidden="true" />
              </div>
            </div>
          </div>
        </div>

        <div className="dialog-footer">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => dialogRef.current?.close()}
          >
            Cancel
          </button>
          <button
            type="submit"
            className="btn btn-primary"
            disabled={isMemberBlocked || isBookUnavailable}
          >
            Confirm & Issue Loan
          </button>
        </div>
      </form>
    </dialog>
  );
}
