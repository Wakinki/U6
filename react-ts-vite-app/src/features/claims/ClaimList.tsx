import type Claim from '../../domain/claim'
import { StatusBadge } from '../../components/StatusBadge'

interface ClaimListProps {
  claims: Claim[]
  selectedId: string
  onSelect: (claimId: string) => void
}

export function ClaimList({ claims, selectedId, onSelect }: ClaimListProps) {
  return (
    <div className="claim-list" aria-label="Seznam reklamací">
      {claims.map((claim) => (
        <button
          className={`claim-row ${claim.id === selectedId ? 'claim-row--selected' : ''}`}
          type="button"
          key={claim.id}
          onClick={() => onSelect(claim.id)}
          aria-pressed={claim.id === selectedId}
        >
          <span className="claim-row__topline">
            <strong>{claim.id}</strong>
            <span>{claim.reportedAt}</span>
          </span>
          <span className="claim-row__name">{claim.customerName}</span>
          <span className="claim-row__product">{claim.productName}</span>
          <StatusBadge label={claim.status} />
        </button>
      ))}
    </div>
  )
}
