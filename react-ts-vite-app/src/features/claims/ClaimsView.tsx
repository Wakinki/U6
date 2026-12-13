import { useState } from 'react'
import { mockDatabase } from '../../data/mockDatabase'
import type Claim from '../../domain/claim'
import { ClaimDetail } from './ClaimDetail'
import { ClaimList } from './ClaimList'
import { createNewClaim } from '../../domain/claim'

export function ClaimsView() {
  const [claims, setClaims] = useState<Claim[]>(() => mockDatabase.claims.getAll())
  const [selectedId, setSelectedId] = useState(() => claims[0]?.id ?? '')
  const invoices = mockDatabase.invoices.getAll()
  const selectedClaim =
    claims.find((claim) => claim.id === selectedId) ?? claims[0]

  function createClaim() {
    const invoice = invoices[0]
    if (!invoice) return

    const claim = mockDatabase.claims.create(createNewClaim(invoice.customerName, invoice.productName, invoice.number, 'Popis reklamace'))

    setClaims(mockDatabase.claims.getAll())
    setSelectedId(claim.id)
  }

  return (
    <main className="claims-layout">
      <aside className="claims-sidebar">
        <div className="claims-sidebar__header">
          <div>
            <p className="eyebrow">Reklamace</p>
            <h1>Přehled případů</h1>
          </div>
          <button className="new-claim-button" type="button" onClick={createClaim}>
            Nová reklamace
          </button>
        </div>
        <ClaimList
          claims={claims}
          selectedId={selectedClaim?.id ?? ''}
          onSelect={setSelectedId}
        />

        <section className="invoice-panel" aria-labelledby="invoice-heading">
          <h2 id="invoice-heading">Evidence faktur</h2>
          {invoices.map((invoice) => (
            <article className="invoice-row" key={invoice.number}>
              <strong>{invoice.number}</strong>
              <span>{invoice.customerName}</span>
              <small>{invoice.productName}</small>
            </article>
          ))}
        </section>
      </aside>

      <section className="claim-detail">
        {selectedClaim ? (
          <ClaimDetail claim={selectedClaim} />
        ) : (
          <p>Žádná reklamace nebyla nalezena.</p>
        )}
      </section>
    </main>
  )
}
