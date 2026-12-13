import { determineWarrantyStatus } from "./warranty"


export type ClaimStatus =
  | 'Dokumenty přijaty'
  | 'Čeká na doplnění'
  | 'Technické posouzení'
  | 'Náhrada připravena'
  | 'Zamítnuto'
  | 'Zrušeno'

export type WarrantyStatus = 'V záruce' | 'Po záruce' | 'Nelze určit'

export default interface Claim {
  id: string
  customerName: string
  productName: string
  invoiceNumber: string
  reportedAt: string
  status: ClaimStatus
  warrantyStatus: WarrantyStatus
  description: string
  attachments: number
}

export function createNewClaim(
  customerName: string,
  productName: string,
  invoiceNumber: string,
  description: string,
  attachments: number = 0,
): Claim {

  const warrantyStatus = determineWarrantyStatus({
    customerName,
    productName,
    invoiceNumber,
    description,
    attachments
  })

  const newClaim: Claim = {
    id: `R-${new Date().getFullYear()}-${Math.floor(Math.random() * 1000)
      .toString()
      .padStart(3, '0')}`,
    customerName,
    productName,
    invoiceNumber,
    reportedAt: new Date().toLocaleDateString('cs-CZ'),
    status: 'Dokumenty přijaty',
    warrantyStatus,
    description,
    attachments,
   }

  return newClaim
}