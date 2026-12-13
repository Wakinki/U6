import type { ClaimStatus } from './claim'

export interface ProcessStage {
  label: ClaimStatus
  description: string
}

export const processStages: ProcessStage[] = [
  {
    label: 'Dokumenty přijaty',
    description: 'Reklamace je evidovaná a čeká na kontrolu podkladů.',
  },
  {
    label: 'Čeká na doplnění',
    description: 'Zákazník má doplnit nebo opravit požadované podklady.',
  },
  {
    label: 'Technické posouzení',
    description: 'Technik posuzuje poruchu, příčinu a dostupnou náhradu.',
  },
  {
    label: 'Náhrada připravena',
    description: 'Náhrada, oprava nebo komponenta je připravena k vydání.',
  },
]




