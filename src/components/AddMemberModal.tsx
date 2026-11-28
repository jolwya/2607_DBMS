import { useEffect, useId, useRef, useState } from 'react';
import { X } from 'lucide-react';
import type { Member, MembershipType } from '../types/library';
import {
  MEMBERSHIP_TYPES,
  isValidContactInfo,
  isValidMemberId,
} from '../data/seedData';

interface AddMemberModalProps {
  isOpen: boolean;
  existingMembers: Member[];
  onClose: () => void;
  onAddMember: (member: Member) => void;
}

const PREFIX_MAP: Record<MembershipType, string> = {
  Student: 'S',
  Faculty: 'F',
  Librarian: 'L',
  Guest: 'G',
};

export function AddMemberModal({
  isOpen,
  existingMembers,
  onClose,
  onAddMember,
}: AddMemberModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  const [membershipType, setMembershipType] = useState<MembershipType>('Student');
  const [memberId, setMemberId] = useState('S-0006');
  const [name, setName] = useState('');
  const [contactInfo, setContactInfo] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const suggestId = (type: MembershipType) => {
    const prefix = PREFIX_MAP[type];
    const count = existingMembers.filter((m) => m.membership_type === type).length + 1;
    return `${prefix}-${String(count).padStart(4, '0')}`;
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen) {
      setMembershipType('Student');
      setMemberId(suggestId('Student'));
      setName('');
      setContactInfo('');
      setErrorMsg(null);
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  const handleTypeChange = (type: MembershipType) => {
    setMembershipType(type);
    setMemberId(suggestId(type));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValidMemberId(memberId, membershipType)) {
      setErrorMsg(
        `Member ID must match ${PREFIX_MAP[membershipType]}-XXXX (excluding 0000).`,
      );
      return;
    }
    if (existingMembers.some((m) => m.member_id === memberId)) {
      setErrorMsg(`Member ID ${memberId} already exists.`);
      return;
    }
    if (!isValidContactInfo(contactInfo)) {
      setErrorMsg('Contact info must be an 11-digit mobile number (e.g., 09123456789).');
      return;
    }
    if (existingMembers.some((m) => m.contact_info === contactInfo)) {
      setErrorMsg('That contact number is already registered to another member.');
      return;
    }

    onAddMember({
      member_id: memberId,
      name: name.trim(),
      contact_info: contactInfo,
      membership_type: membershipType,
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
          Register Library Member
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

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <div className="form-field">
              <label htmlFor="new-member-type" className="form-label">
                Membership Type
              </label>
              <select
                id="new-member-type"
                className="form-select"
                value={membershipType}
                onChange={(e) => handleTypeChange(e.target.value as MembershipType)}
              >
                {MEMBERSHIP_TYPES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-field">
              <label htmlFor="new-member-id" className="form-label">
                Member ID
              </label>
              <span className="form-hint">Format: {PREFIX_MAP[membershipType]}-XXXX</span>
              <input
                id="new-member-id"
                type="text"
                className="form-input mono"
                required
                maxLength={6}
                value={memberId}
                onChange={(e) => setMemberId(e.target.value)}
              />
            </div>
          </div>

          <div className="form-field">
            <label htmlFor="new-member-name" className="form-label">
              Full Name
            </label>
            <input
              id="new-member-name"
              type="text"
              className="form-input"
              required
              autoFocus
              maxLength={150}
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <span className="error-msg">Full name is required.</span>
          </div>

          <div className="form-field">
            <label htmlFor="new-member-contact" className="form-label">
              Mobile Contact Number
            </label>
            <span className="form-hint">11 digits (e.g. 09171234567)</span>
            <input
              id="new-member-contact"
              type="text"
              className="form-input mono"
              pattern="^[0-9]{11}$"
              maxLength={11}
              placeholder="09171234567"
              required
              value={contactInfo}
              onChange={(e) => setContactInfo(e.target.value)}
            />
            <span className="error-msg">Must be an 11-digit mobile number.</span>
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
            Register Member
          </button>
        </div>
      </form>
    </dialog>
  );
}
