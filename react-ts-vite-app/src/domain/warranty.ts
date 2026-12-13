import { mockDatabase } from "../data/mockDatabase"
import type Claim from "./claim"

export type CreateClaimInput = Pick<
  Claim,
  'customerName' | 'productName' | 'invoiceNumber' | 'description' | 'attachments'
>

export function determineWarrantyStatus(input: CreateClaimInput): Claim['warrantyStatus'] {
  const invoice = mockDatabase.invoices.getByNumber(input.invoiceNumber)

  if (
    !invoice ||
    invoice.customerName !== input.customerName ||
    invoice.productName !== input.productName
  ) {
    return 'Nelze určit'
  }

  const purchaseDate = new Date(`${invoice.purchaseDate}T00:00:00`)
  const warrantyEndDate = new Date(purchaseDate)
  warrantyEndDate.setMonth(warrantyEndDate.getMonth() + invoice.warrantyMonths)

  return warrantyEndDate >= new Date() ? 'V záruce' : 'Po záruce'
}