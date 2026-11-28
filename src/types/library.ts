export type Genre =
  | 'Web Development & Java'
  | 'Mathematics'
  | 'Software Programming'
  | 'Theoretical Computer Science'
  | 'Database Management'
  | 'Algorithms & Data Structures'
  | 'Others';

export type FormatType = 'Print' | 'Digital';

export type MembershipType = 'Student' | 'Faculty' | 'Librarian' | 'Guest';

export interface Book {
  book_id: string; // CHAR(4) '0001'–'9999'
  title: string;
  author: string;
  isbn: string; // CHAR(13)
  genre: Genre;
  format_type: FormatType;
  publication_date: string; // YYYY-MM-DD
  available_copies: number; // >= 0
}

export interface Member {
  member_id: string; // CHAR(6) e.g. S-0001, F-0001, L-0001, G-0001
  name: string;
  contact_info: string; // 11-digit mobile number
  membership_type: MembershipType;
}

export interface Transaction {
  transaction_id: number;
  book_id: string;
  member_id: string;
  loan_date: string; // YYYY-MM-DD
  due_date: string; // YYYY-MM-DD
  return_date: string | null; // YYYY-MM-DD or null
}

export type TransactionStatus = 'Returned' | 'Active' | 'Overdue';

export type NavView =
  | 'dashboard'
  | 'books'
  | 'members'
  | 'transactions'
  | 'reports';
