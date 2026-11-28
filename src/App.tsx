import { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import type { Book, Member, NavView, Transaction } from './types/library';
import {
  INITIAL_BOOKS,
  INITIAL_MEMBERS,
  INITIAL_TRANSACTIONS,
  REFERENCE_DATE,
  hasActiveUnreturnedBook,
  hasActiveUnreturnedMember,
} from './data/seedData';
import { Sidebar } from './components/Sidebar';
import { TopHeader } from './components/TopHeader';
import { DashboardOverview } from './components/DashboardOverview';
import { CatalogView } from './components/CatalogView';
import { MembersView } from './components/MembersView';
import { TransactionsView } from './components/TransactionsView';
import { ReportsView } from './components/ReportsView';
import { IssueLoanModal } from './components/IssueLoanModal';
import { AddBookModal } from './components/AddBookModal';
import { AddMemberModal } from './components/AddMemberModal';

export function App() {
  const [books, setBooks] = useState<Book[]>(INITIAL_BOOKS);
  const [members, setMembers] = useState<Member[]>(INITIAL_MEMBERS);
  const [transactions, setTransactions] = useState<Transaction[]>(INITIAL_TRANSACTIONS);

  const [activeView, setActiveView] = useState<NavView>('dashboard');
  const [globalSearch, setGlobalSearch] = useState('');

  const [loanModalOpen, setLoanModalOpen] = useState(false);
  const [preselectedBookId, setPreselectedBookId] = useState<string | null>(null);
  const [addBookOpen, setAddBookOpen] = useState(false);
  const [addMemberOpen, setAddMemberOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 3500);
  };

  const handleOpenIssueLoan = (bookId: string | null = null) => {
    setPreselectedBookId(bookId);
    setLoanModalOpen(true);
  };

  const handleIssueLoan = (
    bookId: string,
    memberId: string,
    loanDate: string,
    dueDate: string,
  ) => {
    const nextId =
      transactions.length > 0
        ? Math.max(...transactions.map((t) => t.transaction_id)) + 1
        : 1;

    setTransactions((prev) => [
      ...prev,
      {
        transaction_id: nextId,
        book_id: bookId,
        member_id: memberId,
        loan_date: loanDate,
        due_date: dueDate,
        return_date: null,
      },
    ]);

    setBooks((prev) =>
      prev.map((b) =>
        b.book_id === bookId
          ? { ...b, available_copies: Math.max(0, b.available_copies - 1) }
          : b,
      ),
    );

    showToast(`Issued TXN #${nextId} for Book ${bookId} to ${memberId} (Due ${dueDate}).`);
  };

  const handleMarkReturned = (transactionId: number) => {
    const target = transactions.find((t) => t.transaction_id === transactionId);
    if (!target || target.return_date !== null) return;

    setTransactions((prev) =>
      prev.map((t) =>
        t.transaction_id === transactionId
          ? { ...t, return_date: REFERENCE_DATE }
          : t,
      ),
    );

    setBooks((prev) =>
      prev.map((b) =>
        b.book_id === target.book_id
          ? { ...b, available_copies: b.available_copies + 1 }
          : b,
      ),
    );

    showToast(
      `Marked TXN #${transactionId} returned (${REFERENCE_DATE}). Copy availability restored.`,
    );
  };

  const handleAddBook = (book: Book) => {
    setBooks((prev) => [...prev, book]);
    showToast(`Added "${book.title}" (${book.book_id}) to catalog.`);
  };

  const handleDeleteBook = (bookId: string) => {
    if (hasActiveUnreturnedBook(bookId, transactions)) {
      showToast(`Blocked: Book ${bookId} has active unreturned transaction(s).`);
      return;
    }
    setBooks((prev) => prev.filter((b) => b.book_id !== bookId));
    showToast(`Removed book ${bookId} from catalog.`);
  };

  const handleAddMember = (member: Member) => {
    setMembers((prev) => [...prev, member]);
    showToast(`Registered ${member.name} (${member.member_id}).`);
  };

  const handleDeleteMember = (memberId: string) => {
    if (hasActiveUnreturnedMember(memberId, transactions)) {
      showToast(`Blocked: Member ${memberId} still has unreturned book(s).`);
      return;
    }
    setMembers((prev) => prev.filter((m) => m.member_id !== memberId));
    showToast(`Removed member ${memberId}.`);
  };

  return (
    <div className="app-shell">
      <Sidebar
        activeView={activeView}
        onSelectView={setActiveView}
        onLogout={() => showToast('Logged in as Maria Cecilia D. Lobo (L-0001).')}
      />

      <div className="main-area">
        <TopHeader
          activeView={activeView}
          searchQuery={globalSearch}
          onSearchChange={setGlobalSearch}
          onOpenIssueLoan={() => handleOpenIssueLoan(null)}
        />

        <main className="page-content">
          {activeView === 'dashboard' && (
            <DashboardOverview
              books={books}
              members={members}
              transactions={transactions}
              onIssueLoanForBook={(id) => handleOpenIssueLoan(id)}
              onMarkReturned={handleMarkReturned}
            />
          )}

          {activeView === 'books' && (
            <CatalogView
              books={books}
              transactions={transactions}
              bookSearch={globalSearch}
              onIssueLoanForBook={(id) => handleOpenIssueLoan(id)}
              onOpenAddBook={() => setAddBookOpen(true)}
              onDeleteBook={handleDeleteBook}
            />
          )}

          {activeView === 'members' && (
            <MembersView
              members={members}
              transactions={transactions}
              onOpenAddMember={() => setAddMemberOpen(true)}
              onDeleteMember={handleDeleteMember}
            />
          )}

          {activeView === 'transactions' && (
            <TransactionsView
              mode="all"
              books={books}
              members={members}
              transactions={transactions}
              onMarkReturned={handleMarkReturned}
              onOpenIssueLoan={() => handleOpenIssueLoan(null)}
            />
          )}

          {activeView === 'reports' && (
            <ReportsView
              books={books}
              members={members}
              transactions={transactions}
            />
          )}
        </main>

        <footer className="app-footer">
          <div className="app-footer-title">ICS2607 - Library DBMS</div>
          <div className="app-footer-members">
            AMPARO | LARA | LATORRE | LORENZO | REYES
          </div>
        </footer>
      </div>

      <IssueLoanModal
        isOpen={loanModalOpen}
        preselectedBookId={preselectedBookId}
        books={books}
        members={members}
        transactions={transactions}
        onClose={() => setLoanModalOpen(false)}
        onIssueLoan={handleIssueLoan}
      />

      <AddBookModal
        isOpen={addBookOpen}
        existingBooks={books}
        onClose={() => setAddBookOpen(false)}
        onAddBook={handleAddBook}
      />

      <AddMemberModal
        isOpen={addMemberOpen}
        existingMembers={members}
        onClose={() => setAddMemberOpen(false)}
        onAddMember={handleAddMember}
      />

      {toast && (
        <div className="toast-banner" role="status" aria-live="polite">
          <CheckCircle2 size={16} color="#4ade80" aria-hidden="true" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}

export default App;
