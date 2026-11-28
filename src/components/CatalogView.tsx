import { useMemo, useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import type { Book, FormatType, Genre, Transaction } from '../types/library';
import { GENRES, hasActiveUnreturnedBook } from '../data/seedData';
import { CopiesBadge, FormatBadge } from './Badges';

interface CatalogViewProps {
  books: Book[];
  transactions: Transaction[];
  bookSearch: string;
  onIssueLoanForBook: (bookId: string) => void;
  onOpenAddBook: () => void;
  onDeleteBook: (bookId: string) => void;
}

type BookFilterPill = 'all' | 'available' | FormatType;

export function CatalogView({
  books,
  transactions,
  bookSearch,
  onIssueLoanForBook,
  onOpenAddBook,
  onDeleteBook,
}: CatalogViewProps) {
  const [bookPill, setBookPill] = useState<BookFilterPill>('all');
  const [genreFilter, setGenreFilter] = useState<'all' | Genre>('all');
  const query = bookSearch.trim().toLowerCase();

  const filteredBooks = useMemo(() => {
    return books.filter((b) => {
      if (bookPill === 'available' && b.available_copies <= 0) return false;
      if (bookPill === 'Print' && b.format_type !== 'Print') return false;
      if (bookPill === 'Digital' && b.format_type !== 'Digital') return false;
      if (genreFilter !== 'all' && b.genre !== genreFilter) return false;
      if (query) {
        const matchesTitleOrAuthor =
          b.title.toLowerCase().includes(query) ||
          b.author.toLowerCase().includes(query);
        if (!matchesTitleOrAuthor) return false;
      }
      return true;
    });
  }, [books, bookPill, genreFilter, query]);

  return (
    <div className="card">
      <div className="card-header">
        <div className="card-title-group">
          <h2 id="full-catalog-caption" className="card-title">
            Book Catalog
          </h2>
        </div>

        <button type="button" className="btn btn-primary" onClick={onOpenAddBook}>
          <Plus size={16} aria-hidden="true" />
          <span>Add Book</span>
        </button>
      </div>

      <div className="filter-bar">
        <div className="pill-group">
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
          aria-label="Filter catalog by genre"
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
        aria-labelledby="full-catalog-caption"
        className="table-wrapper table-wrapper-tall"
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
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredBooks.length === 0 ? (
              <tr>
                <td colSpan={8} style={{ textAlign: 'center', padding: 24, color: 'var(--text-muted)' }}>
                  No books match the current title/author search or filter.
                </td>
              </tr>
            ) : (
              filteredBooks.map((book) => {
                const hasActive = hasActiveUnreturnedBook(book.book_id, transactions);
                return (
                  <tr key={book.book_id}>
                    <td className="mono" style={{ fontWeight: 600 }}>
                      {book.book_id}
                    </td>
                    <td>
                      <div style={{ fontWeight: 600 }}>{book.title}</div>
                      <div style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>
                        {book.author}
                      </div>
                    </td>
                    <td className="mono" style={{ fontSize: 11.5 }}>
                      {book.isbn}
                    </td>
                    <td>{book.genre}</td>
                    <td>
                      <FormatBadge format={book.format_type} />
                    </td>
                    <td className="mono">{book.publication_date}</td>
                    <td>
                      <CopiesBadge copies={book.available_copies} />
                    </td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        <button
                          type="button"
                          className="btn btn-sm btn-primary"
                          disabled={book.available_copies <= 0}
                          onClick={() => onIssueLoanForBook(book.book_id)}
                        >
                          Issue Loan
                        </button>
                        <button
                          type="button"
                          className="btn btn-sm btn-danger-outline"
                          disabled={hasActive}
                          title={
                            hasActive
                              ? 'Cannot delete: book has active unreturned transaction(s)'
                              : 'Delete book from catalog'
                          }
                          aria-label={`Delete ${book.title}`}
                          onClick={() => onDeleteBook(book.book_id)}
                        >
                          <Trash2 size={13} aria-hidden="true" />
                        </button>
                      </div>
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
