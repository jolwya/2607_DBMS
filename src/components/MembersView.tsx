import { useMemo, useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import type { Member, MembershipType, Transaction } from '../types/library';
import {
  MEMBERSHIP_TYPES,
  hasActiveUnreturnedMember,
} from '../data/seedData';
import { RoleBadge } from './Badges';

interface MembersViewProps {
  members: Member[];
  transactions: Transaction[];
  onOpenAddMember: () => void;
  onDeleteMember: (memberId: string) => void;
}

export function MembersView({
  members,
  transactions,
  onOpenAddMember,
  onDeleteMember,
}: MembersViewProps) {
  const [roleFilter, setRoleFilter] = useState<'all' | MembershipType>('all');

  const filteredMembers = useMemo(() => {
    return members.filter((m) => {
      if (roleFilter !== 'all' && m.membership_type !== roleFilter) return false;
      return true;
    });
  }, [members, roleFilter]);

  return (
    <div className="card">
      <div className="card-header">
        <div className="card-title-group">
          <h2 id="members-table-caption" className="card-title">
            Registered Library Members
          </h2>
        </div>

        <button type="button" className="btn btn-primary" onClick={onOpenAddMember}>
          <Plus size={16} aria-hidden="true" />
          <span>Register Member</span>
        </button>
      </div>

      <div className="filter-bar">
        <div className="pill-group">
          <button
            type="button"
            className={`filter-pill ${roleFilter === 'all' ? 'active' : ''}`}
            onClick={() => setRoleFilter('all')}
          >
            All ({members.length})
          </button>
          {MEMBERSHIP_TYPES.map((type) => (
            <button
              key={type}
              type="button"
              className={`filter-pill ${roleFilter === type ? 'active' : ''}`}
              onClick={() => setRoleFilter(type)}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      <div
        tabIndex={0}
        role="region"
        aria-labelledby="members-table-caption"
        className="table-wrapper table-wrapper-tall"
      >
        <table className="data-table">
          <thead>
            <tr>
              <th>Member ID</th>
              <th>Name</th>
              <th>Membership Type</th>
              <th>Contact Info</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredMembers.map((member) => {
              const hasUnreturned = hasActiveUnreturnedMember(member.member_id, transactions);

              return (
                <tr key={member.member_id}>
                  <td className="mono" style={{ fontWeight: 600 }}>
                    {member.member_id}
                  </td>
                  <td style={{ fontWeight: 600 }}>{member.name}</td>
                  <td>
                    <RoleBadge type={member.membership_type} />
                  </td>
                  <td className="mono">{member.contact_info}</td>
                  <td>
                    <button
                      type="button"
                      className="btn btn-sm btn-danger-outline"
                      disabled={hasUnreturned}
                      title={
                        hasUnreturned
                          ? 'Cannot delete: member still has unreturned book(s)'
                          : 'Delete member'
                      }
                      aria-label={`Delete ${member.name}`}
                      onClick={() => onDeleteMember(member.member_id)}
                    >
                      <Trash2 size={13} aria-hidden="true" />
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
