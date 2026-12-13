
import type Claim from '../../domain/claim'
import { processStages } from '../../domain/process'

interface ClaimDetailProps {
  claim: Claim
}

export function ClaimDetail({ claim }: ClaimDetailProps) {
  const activeStageIndex = Math.max(
    0,
    processStages.findIndex((stage) => stage.label === claim.status),
  )

  return (
    <>
      <header className="claim-detail__header">
        <div>
          <p className="eyebrow">Reklamace {claim.id}</p>
          <h2>{claim.productName}</h2>
        </div>
      </header>

      <section className="detail-section" aria-labelledby="claim-info-heading">
        <h3 id="claim-info-heading">Údaje o případu</h3>
        <dl className="detail-grid">
          <div>
            <dt>Zákazník</dt>
            <dd>{claim.customerName}</dd>
          </div>
          <div>
            <dt>Číslo faktury</dt>
            <dd>{claim.invoiceNumber}</dd>
          </div>
          <div>
            <dt>Stav záruky</dt>
            <dd>{claim.warrantyStatus}</dd>
          </div>
          <div>
            <dt>Nahlášeno</dt>
            <dd>{claim.reportedAt}</dd>
          </div>
        </dl>
        <div className="description-block">
          <span>Popis poruchy</span>
          <p>{claim.description}</p>
        </div>
      </section>

      <section className="detail-section" aria-labelledby="process-heading">
        <h3 id="process-heading">Postup reklamace</h3>
        <ol className="process-steps">
          {processStages.map((stage, index) => (
            <li
              className={index === activeStageIndex ? 'process-step--active' : ''}
              key={stage.label}
              aria-current={index === activeStageIndex ? 'step' : undefined}
            >
              <span className="process-step__number">{index + 1}</span>
              <span>
                <strong>{stage.label}</strong>
                <small>{stage.description}</small>
              </span>
            </li>
          ))}
        </ol>
      </section>

      <section className="detail-section" aria-labelledby="attachments-heading">
        <h3 id="attachments-heading">Přílohy</h3>
        <p>{claim.attachments} fotografií, videí nebo dokumentů</p>
      </section>
    </>
  )
}
