import { useEffect, useId, useRef, useState } from 'react';
import { X } from 'lucide-react';
import type { Book, FormatType, Genre } from '../types/library';
import { GENRES, isValidBookId, isValidIsbn } from '../data/seedData';

interface AddBookModalProps {
  isOpen: boolean;
  existingBooks: Book[];
  onClose: () => void;
  onAddBook: (book: Book) => void;
}

export function AddBookModal({
  isOpen,
  existingBooks,
  onClose,
  onAddBook,
}: AddBookModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  const [bookId, setBookId] = useState('');
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [isbn, setIsbn] = useState('');
  const [genre, setGenre] = useState<Genre>('Software Programming');
  const [formatType, setFormatType] = useState<FormatType>('Print');
  const [pubDate, setPubDate] = useState('2026-01-01');
  const [copies, setCopies] = useState(1);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen) {
      const nextNum = existingBooks.length + 1;
      setBookId(String(nextNum).padStart(4, '0'));
      setTitle('');
      setAuthor('');
      setIsbn('');
      setGenre('Software Programming');
      setFormatType('Print');
      setPubDate('2026-01-01');
      setCopies(1);
      setErrorMsg(null);
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [isOpen, existingBooks.length]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValidBookId(bookId)) {
      setErrorMsg('Book ID must be 4 digits between 0001 and 9999.');
      return;
    }
    if (existingBooks.some((b) => b.book_id === bookId)) {
      setErrorMsg(`Book ID ${bookId} already exists.`);
      return;
    }
    if (!isValidIsbn(isbn)) {
      setErrorMsg('ISBN must be exactly 13 digits.');
      return;
    }
    if (existingBooks.some((b) => b.isbn === isbn)) {
      setErrorMsg(`ISBN ${isbn} is already registered to another book.`);
      return;
    }

    onAddBook({
      book_id: bookId,
      title: title.trim(),
      author: author.trim(),
      isbn,
      genre,
      format_type: formatType,
      publication_date: pubDate,
      available_copies: Number(copies),
    });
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
          Add New Catalog Title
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
          {errorMsg && (
            <div className="warning-banner" role="alert">
              <span>{errorMsg}</span>
            </div>
          )}

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: 12 }}>
            <div className="form-field">
              <label htmlFor="new-book-id" className="form-label">
                Book ID
              </label>
              <span className="form-hint">4 digits (0001–9999)</span>
              <input
                id="new-book-id"
                type="text"
                className="form-input mono"
                pattern="^(?!0000)[0-9]{4}$"
                maxLength={4}
                required
                autoFocus
                value={bookId}
                onChange={(e) => setBookId(e.target.value)}
              />
              <span className="error-msg">Enter 4 digits (not 0000).</span>
            </div>

            <div className="form-field">
              <label htmlFor="new-book-isbn" className="form-label">
                ISBN-13
              </label>
              <span className="form-hint">13-digit numeric string</span>
              <input
                id="new-book-isbn"
                type="text"
                className="form-input mono"
                pattern="^[0-9]{13}$"
                maxLength={13}
                placeholder="9780123456789"
                required
                value={isbn}
                onChange={(e) => setIsbn(e.target.value)}
              />
              <span className="error-msg">Must be exactly 13 digits.</span>
            </div>
          </div>

          <div className="form-field">
            <label htmlFor="new-book-title" className="form-label">
              Title
            </label>
            <input
              id="new-book-title"
              type="text"
              className="form-input"
              required
              maxLength={255}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
            <span className="error-msg">Book title is required.</span>
          </div>

          <div className="form-field">
            <label htmlFor="new-book-author" className="form-label">
              Author(s)
            </label>
            <input
              id="new-book-author"
              type="text"
              className="form-input"
              required
              maxLength={255}
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
            />
            <span className="error-msg">Author is required.</span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 12 }}>
            <div className="form-field">
              <label htmlFor="new-book-genre" className="form-label">
                Genre
              </label>
              <select
                id="new-book-genre"
                className="form-select"
                value={genre}
                onChange={(e) => setGenre(e.target.value as Genre)}
              >
                {GENRES.map((g) => (
                  <option key={g} value={g}>
                    {g}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-field">
              <label htmlFor="new-book-format" className="form-label">
                Format
              </label>
              <select
                id="new-book-format"
                className="form-select"
                value={formatType}
                onChange={(e) => setFormatType(e.target.value as FormatType)}
              >
                <option value="Print">Print</option>
                <option value="Digital">Digital</option>
              </select>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <div className="form-field">
              <label htmlFor="new-book-date" className="form-label">
                Publication Date
              </label>
              <input
                id="new-book-date"
                type="date"
                className="form-input mono"
                required
                value={pubDate}
                onChange={(e) => setPubDate(e.target.value)}
              />
            </div>

            <div className="form-field">
              <label htmlFor="new-book-copies" className="form-label">
                Available Copies
              </label>
              <input
                id="new-book-copies"
                type="number"
                className="form-input mono"
                min={0}
                required
                value={copies}
                onChange={(e) => setCopies(Number(e.target.value))}
              />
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
          <button type="submit" className="btn btn-primary">
            Add Book to Catalog
          </button>
        </div>
      </form>
    </dialog>
  );
}
