import type Claim from '../domain/claim'
import type Invoice from '../domain/invoice'



export type UpdateClaimInput = Partial<Omit<Claim, 'id'>>

const seedClaims: Claim[] = [
  {
    id: 'R-2026-001',
    customerName: 'Jana Nováková',
    productName: 'Stropní svítidlo Luna 60',
    invoiceNumber: 'FV-2025-1842',
    reportedAt: '12. 12. 2026',
    status: 'Dokumenty přijaty',
    warrantyStatus: 'V záruce',
    description: 'Svítidlo po zapnutí bliká a jedno světlo se nerozsvítí.',
    attachments: 4,
  },
  {
    id: 'R-2026-002',
    customerName: 'Petr Dvořák',
    productName: 'Venkovní nástěnnka Nord',
    invoiceNumber: 'FV-2024-9731',
    reportedAt: '10. 12. 2026',
    status: 'Čeká na doplnění',
    warrantyStatus: 'Po záruce',
    description: 'Poškození krytu a nefunkční ovládání stmívání.',
    attachments: 2,
  },
  {
    id: 'R-2026-003',
    customerName: 'Studio Forma',
    productName: 'Závěsný panel Matrix 120',
    invoiceNumber: 'FV-2025-2208',
    reportedAt: '8. 12. 2026',
    status: 'Technické posouzení',
    warrantyStatus: 'V záruce',
    description: 'Asymetrický úbytek jasu mezi jednotlivými segmenty.',
    attachments: 6,
  },
]

const seedInvoices: Invoice[] = [
  {
    number: 'FV-2025-1842',
    customerName: 'Jana Nováková',
    productName: 'Stropní svítidlo Luna 60',
    purchaseDate: '2025-10-15',
    warrantyMonths: 24,
  },
  {
    number: 'FV-2024-9731',
    customerName: 'Petr Dvořák',
    productName: 'Venkovní nástěnnka Nord',
    purchaseDate: '2023-11-20',
    warrantyMonths: 24,
  },
  {
    number: 'FV-2025-2208',
    customerName: 'Studio Forma',
    productName: 'Závěsný panel Matrix 120',
    purchaseDate: '2026-05-03',
    warrantyMonths: 36,
  },
]

let claims: Claim[] = seedClaims.map((claim) => ({ ...claim }))
let invoices: Invoice[] = seedInvoices.map((invoice) => ({ ...invoice }))



export const mockDatabase = {
  claims: {
    getAll: (): Claim[] => claims.map((claim) => ({ ...claim })),

    getById: (id: string): Claim | undefined => {
      const claim = claims.find((item) => item.id === id)
      return claim ? { ...claim } : undefined
    },

    create: (claim: Claim): Claim => {
      const exists = claims.some((item) => item.id === claim.id)
      if (exists) throw new Error(`Reklamace ${claim.id} již existuje.`)

      claims = [...claims, claim]
      return { ...claim }
    },

    update: (id: string, changes: UpdateClaimInput): Claim | undefined => {
      const index = claims.findIndex((claim) => claim.id === id)
      if (index === -1) return undefined

      const updatedClaim = { ...claims[index], ...changes, id }
      claims = claims.map((claim, claimIndex) =>
        claimIndex === index ? updatedClaim : claim,
      )
      return { ...updatedClaim }
    },

    delete: (id: string): boolean => {
      const exists = claims.some((claim) => claim.id === id)
      claims = claims.filter((claim) => claim.id !== id)
      return exists
    },

    reset: (): Claim[] => {
      claims = seedClaims.map((claim) => ({ ...claim }))
      return claims.map((claim) => ({ ...claim }))
    },
  },

  invoices: {
    getAll: (): Invoice[] => invoices.map((invoice) => ({ ...invoice })),

    getByNumber: (number: string): Invoice | undefined => {
      const invoice = invoices.find((item) => item.number === number)
      return invoice ? { ...invoice } : undefined
    },

    create: (invoice: Invoice): Invoice => {
      const exists = invoices.some((item) => item.number === invoice.number)
      if (exists) throw new Error(`Faktura ${invoice.number} již existuje.`)

      invoices = [...invoices, { ...invoice }]
      return { ...invoice }
    },

    update: (number: string, changes: Partial<Omit<Invoice, 'number'>>): Invoice | undefined => {
      const index = invoices.findIndex((invoice) => invoice.number === number)
      if (index === -1) return undefined

      const updatedInvoice = { ...invoices[index], ...changes, number }
      invoices = invoices.map((invoice, invoiceIndex) =>
        invoiceIndex === index ? updatedInvoice : invoice,
      )
      return { ...updatedInvoice }
    },

    delete: (number: string): boolean => {
      const exists = invoices.some((invoice) => invoice.number === number)
      invoices = invoices.filter((invoice) => invoice.number !== number)
      return exists
    },

    reset: (): Invoice[] => {
      invoices = seedInvoices.map((invoice) => ({ ...invoice }))
      return invoices.map((invoice) => ({ ...invoice }))
    },
  },
}
