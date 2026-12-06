import type {
  Book,
  Genre,
  Member,
  MembershipType,
  Transaction,
  TransactionStatus,
} from '../types/library';

export const REFERENCE_DATE = '2026-11-29';

export const GENRES: Genre[] = [
  'Web Development & Java',
  'Mathematics',
  'Software Programming',
  'Theoretical Computer Science',
  'Database Management',
  'Algorithms & Data Structures',
  'Others',
];

export const MEMBERSHIP_TYPES: MembershipType[] = [
  'Student',
  'Faculty',
  'Librarian',
  'Guest',
];

export const INITIAL_BOOKS: Book[] = [
  {
    book_id: '0001',
    title: 'Head First Servlets and JSP 1st Edition',
    author: 'Bert Bates, Kathy Sierra, Bryan Basham',
    isbn: '9780596005405',
    genre: 'Web Development & Java',
    format_type: 'Print',
    publication_date: '2004-08-01',
    available_copies: 2,
  },
  {
    book_id: '0002',
    title: 'Head First Servlets and JSP 2nd Edition',
    author: 'Bert Bates, Kathy Sierra, Bryan Basham',
    isbn: '9780596516680',
    genre: 'Web Development & Java',
    format_type: 'Print',
    publication_date: '2008-04-29',
    available_copies: 2,
  },
  {
    book_id: '0003',
    title: 'Head First Servlets and JSP 2nd Edition',
    author: 'Bert Bates, Kathy Sierra, Bryan Basham',
    isbn: '9780596522261',
    genre: 'Web Development & Java',
    format_type: 'Digital',
    publication_date: '2008-01-01',
    available_copies: 1,
  },
  {
    book_id: '0004',
    title: 'Simplified Approach to Differential Calculus',
    author: 'Jonathan B. Cabero',
    isbn: '9789710865826',
    genre: 'Mathematics',
    format_type: 'Print',
    publication_date: '2006-01-01',
    available_copies: 2,
  },
  {
    book_id: '0005',
    title: 'Java Essentials Volume 1: Programming Fundamentals',
    author: 'Lawrence G. Decamora III, Michelle C. Decamora',
    isbn: '9781636515021',
    genre: 'Software Programming',
    format_type: 'Print',
    publication_date: '2025-09-25',
    available_copies: 1,
  },
  {
    book_id: '0006',
    title: 'Java Essentials Volume 2: Object-Oriented Programming and Beyond',
    author: 'Lawrence G. Decamora III, Michelle C. Decamora',
    isbn: '9781636516578',
    genre: 'Software Programming',
    format_type: 'Print',
    publication_date: '2026-01-12',
    available_copies: 2,
  },
  {
    book_id: '0007',
    title: 'Theory of Computation',
    author: 'George Tourlakis',
    isbn: '9781118014783',
    genre: 'Theoretical Computer Science',
    format_type: 'Print',
    publication_date: '2012-04-17',
    available_copies: 3,
  },
  {
    book_id: '0008',
    title: 'SQL QuickStart Guide',
    author: 'Walter Shields',
    isbn: '9781945051753',
    genre: 'Database Management',
    format_type: 'Print',
    publication_date: '2019-11-18',
    available_copies: 1,
  },
  {
    book_id: '0009',
    title: 'MySQL for Beginners: Learn MySQL Database Using PHP',
    author: 'Bruce Herbert',
    isbn: '9781070203898',
    genre: 'Database Management',
    format_type: 'Print',
    publication_date: '2019-05-25',
    available_copies: 1,
  },
  {
    book_id: '0010',
    title: 'Data structures and algorithms',
    author: 'Cecil Jose A. Delfinado',
    isbn: '9789719804352',
    genre: 'Algorithms & Data Structures',
    format_type: 'Print',
    publication_date: '2016-01-01',
    available_copies: 2,
  },
  {
    book_id: '0011',
    title: 'Automata Theory',
    author: 'Cecil Jose A. Delfinado',
    isbn: '9789719801733',
    genre: 'Theoretical Computer Science',
    format_type: 'Print',
    publication_date: '2014-01-01',
    available_copies: 0,
  },
  {
    book_id: '0012',
    title: 'The Algorithm Design Manual 3rd Edition',
    author: 'Steven S. Skiena',
    isbn: '9783030542559',
    genre: 'Algorithms & Data Structures',
    format_type: 'Digital',
    publication_date: '2020-10-06',
    available_copies: 1,
  },
  {
    book_id: '0013',
    title: 'Linear Algebra with Applications',
    author: 'Gareth Williams',
    isbn: '9781284154696',
    genre: 'Mathematics',
    format_type: 'Print',
    publication_date: '2017-01-01',
    available_copies: 2,
  },
  {
    book_id: '0014',
    title: 'Advanced Algorithms and Data Structures',
    author: 'Marcello La Rocca',
    isbn: '9781638350224',
    genre: 'Algorithms & Data Structures',
    format_type: 'Digital',
    publication_date: '2021-06-29',
    available_copies: 0,
  },
  {
    book_id: '0015',
    title: 'MySQL Cookbook',
    author: 'Sveta Smirnova, Alkin Tezuysal',
    isbn: '9781492093138',
    genre: 'Database Management',
    format_type: 'Digital',
    publication_date: '2022-08-02',
    available_copies: 3,
  },
  {
    book_id: '0016',
    title: 'Introduction to Algorithms 4th edition',
    author: 'Thomas H. Cormen, Charles E. Leiserson, Ronald L. Rivest, Clifford Stein',
    isbn: '9780262046305',
    genre: 'Algorithms & Data Structures',
    format_type: 'Print',
    publication_date: '2022-04-05',
    available_copies: 2,
  },
  {
    book_id: '0017',
    title: 'Logic and Language Models for Computer Science 4th Edition',
    author: 'Dana Richards and Henry Hamburger',
    isbn: '9789811260667',
    genre: 'Theoretical Computer Science',
    format_type: 'Print',
    publication_date: '2023-01-27',
    available_copies: 2,
  },
  {
    book_id: '0018',
    title: 'Foundation Mathematics for Computer Science',
    author: 'John Vince',
    isbn: '9783031665493',
    genre: 'Mathematics',
    format_type: 'Digital',
    publication_date: '2024-09-26',
    available_copies: 0,
  },
  {
    book_id: '0019',
    title: 'Calculus for Computer Graphics',
    author: 'John Vince',
    isbn: '9783030113766',
    genre: 'Mathematics',
    format_type: 'Digital',
    publication_date: '2019-03-12',
    available_copies: 1,
  },
  {
    book_id: '0020',
    title: 'Fundamental Concepts in Computer Science',
    author: 'Erol Gelenbe, Jean-Pierre Kahane',
    isbn: '9781848168176',
    genre: 'Theoretical Computer Science',
    format_type: 'Print',
    publication_date: '2009-02-06',
    available_copies: 3,
  },
];

export const INITIAL_MEMBERS: Member[] = [
  { member_id: 'S-0001', name: 'Caitlin Julia', contact_info: '09174829104', membership_type: 'Student' },
  { member_id: 'S-0002', name: 'Guian Paulo Lara', contact_info: '09187352049', membership_type: 'Student' },
  { member_id: 'S-0003', name: 'Mikhail Joshua Latorre', contact_info: '09956148372', membership_type: 'Student' },
  { member_id: 'S-0004', name: 'Jilliane Lorenzo', contact_info: '09082945610', membership_type: 'Student' },
  { member_id: 'S-0005', name: 'Aisha Julliene Reyes', contact_info: '09918473205', membership_type: 'Student' },
  { member_id: 'F-0001', name: 'Asst. Prof. Lawrence G. Decamora III', contact_info: '09275037891', membership_type: 'Faculty' },
  { member_id: 'F-0002', name: 'Asst. Prof. Cecil Jose A. Delfinado', contact_info: '09479201468', membership_type: 'Faculty' },
  { member_id: 'F-0003', name: 'Asst. Prof. Jonathan B. Cabero', contact_info: '09663184920', membership_type: 'Faculty' },
  { member_id: 'L-0001', name: 'Maria Cecilia D. Lobo', contact_info: '09297640531', membership_type: 'Librarian' },
  { member_id: 'L-0002', name: 'Kristi Ma. Fevie Macasaet-Recinto', contact_info: '08951426893', membership_type: 'Librarian' },
  { member_id: 'G-0001', name: 'Juan Luna', contact_info: '09193847261', membership_type: 'Guest' },
];

export const INITIAL_TRANSACTIONS: Transaction[] = [
  { transaction_id: 1, book_id: '0001', member_id: 'S-0001', loan_date: '2026-10-01', due_date: '2026-10-15', return_date: '2026-10-12' },
  { transaction_id: 2, book_id: '0004', member_id: 'S-0002', loan_date: '2026-10-03', due_date: '2026-10-17', return_date: '2026-10-16' },
  { transaction_id: 3, book_id: '0007', member_id: 'S-0003', loan_date: '2026-10-05', due_date: '2026-10-19', return_date: '2026-10-21' },
  { transaction_id: 4, book_id: '0010', member_id: 'F-0001', loan_date: '2026-10-10', due_date: '2026-11-09', return_date: '2026-11-02' },
  { transaction_id: 5, book_id: '0012', member_id: 'S-0004', loan_date: '2026-10-14', due_date: '2026-10-28', return_date: '2026-10-28' },
  { transaction_id: 6, book_id: '0005', member_id: 'S-0005', loan_date: '2026-10-20', due_date: '2026-11-03', return_date: '2026-11-01' },
  { transaction_id: 7, book_id: '0016', member_id: 'F-0002', loan_date: '2026-11-01', due_date: '2026-12-01', return_date: '2026-11-18' },
  { transaction_id: 8, book_id: '0018', member_id: 'S-0001', loan_date: '2026-11-05', due_date: '2026-11-19', return_date: null },
  { transaction_id: 9, book_id: '0002', member_id: 'F-0003', loan_date: '2026-11-10', due_date: '2026-12-10', return_date: null },
  { transaction_id: 10, book_id: '0011', member_id: 'S-0002', loan_date: '2026-11-15', due_date: '2026-11-29', return_date: null },
  { transaction_id: 11, book_id: '0014', member_id: 'S-0003', loan_date: '2026-11-18', due_date: '2026-12-02', return_date: null },
  { transaction_id: 12, book_id: '0008', member_id: 'S-0005', loan_date: '2026-11-20', due_date: '2026-12-04', return_date: null },
];

export function getLoanDurationDays(membershipType: MembershipType): number {
  return membershipType === 'Faculty' || membershipType === 'Librarian' ? 30 : 14;
}

export function addDaysToIsoDate(isoDate: string, days: number): string {
  const [y, m, d] = isoDate.split('-').map(Number);
  const date = new Date(Date.UTC(y, m - 1, d + days));
  return date.toISOString().slice(0, 10);
}

export function getDaysBetween(fromIso: string, toIso: string): number {
  const [y1, m1, d1] = fromIso.split('-').map(Number);
  const [y2, m2, d2] = toIso.split('-').map(Number);
  const utc1 = Date.UTC(y1, m1 - 1, d1);
  const utc2 = Date.UTC(y2, m2 - 1, d2);
  return Math.round((utc2 - utc1) / (1000 * 60 * 60 * 24));
}

export function getTransactionStatus(
  txn: Transaction,
  referenceDate: string = REFERENCE_DATE,
): TransactionStatus {
  if (txn.return_date !== null) return 'Returned';
  if (txn.due_date < referenceDate) return 'Overdue';
  return 'Active';
}

export function getDaysOverdue(
  txn: Transaction,
  referenceDate: string = REFERENCE_DATE,
): number {
  if (txn.return_date !== null) return 0;
  const diff = getDaysBetween(txn.due_date, referenceDate);
  return diff > 0 ? diff : 0;
}

export function getMemberOverdueTransactions(
  memberId: string,
  transactions: Transaction[],
  referenceDate: string = REFERENCE_DATE,
): Transaction[] {
  return transactions.filter(
    (t) =>
      t.member_id === memberId &&
      t.return_date === null &&
      t.due_date < referenceDate,
  );
}

export function hasActiveUnreturnedBook(
  bookId: string,
  transactions: Transaction[],
): boolean {
  return transactions.some(
    (t) => t.book_id === bookId && t.return_date === null,
  );
}

export function hasActiveUnreturnedMember(
  memberId: string,
  transactions: Transaction[],
): boolean {
  return transactions.some(
    (t) => t.member_id === memberId && t.return_date === null,
  );
}

export function isValidBookId(id: string): boolean {
  return /^[0-9]{4}$/.test(id) && id !== '0000';
}

export function isValidIsbn(isbn: string): boolean {
  return /^[0-9]{13}$/.test(isbn);
}

export function isValidMemberId(id: string, type: MembershipType): boolean {
  const prefixMap: Record<MembershipType, string> = {
    Student: 'S',
    Faculty: 'F',
    Librarian: 'L',
    Guest: 'G',
  };
  const prefix = prefixMap[type];
  const pattern = new RegExp(`^${prefix}-[0-9]{4}$`);
  return pattern.test(id) && id !== `${prefix}-0000`;
}

export function isValidContactInfo(contact: string): boolean {
  return /^[0-9]{11}$/.test(contact);
}
