import type { FormatType, MembershipType, TransactionStatus } from '../types/library';

export function RoleBadge({ type }: { type: MembershipType }) {
  const classMap: Record<MembershipType, string> = {
    Student: 'badge badge-blue',
    Faculty: 'badge badge-amber',
    Guest: 'badge badge-amber',
    Librarian: 'badge badge-indigo',
  };
  return <span className={classMap[type]}>{type}</span>;
}

export function FormatBadge({ format }: { format: FormatType }) {
  return (
    <span className={format === 'Digital' ? 'badge badge-teal' : 'badge badge-gray'}>
      {format}
    </span>
  );
}

export function CopiesBadge({ copies }: { copies: number }) {
  if (copies <= 0) {
    return <span className="badge badge-red">0 Copies Left</span>;
  }
  return <span className="badge badge-green">{copies} Available</span>;
}

export function StatusBadge({ status }: { status: TransactionStatus }) {
  if (status === 'Returned') {
    return <span className="badge badge-green">Returned</span>;
  }
  if (status === 'Overdue') {
    return <span className="badge badge-red">Overdue</span>;
  }
  return <span className="badge badge-blue">Active Loan</span>;
}
