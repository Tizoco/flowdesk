// Os possíveis estados de uma solicitação.
// "union type": o valor só pode ser UM desses textos exatos.
export type RequestStatus = "draft" | "pending" | "approved" | "rejected";

// Uma etapa de aprovação dentro do fluxo.
export interface ApprovalStep {
  id: string;
  approverId: string;
  order: number; // posição da etapa no fluxo (1, 2, 3...)
  decision?: "approved" | "rejected"; // "?" = campo opcional (pode não existir ainda)
  decidedAt?: Date;
}

// Uma solicitação completa, com suas etapas de aprovação.
export interface RequestItem {
  id: string;
  title: string;
  requesterId: string;
  status: RequestStatus;
  steps: ApprovalStep[]; // array de ApprovalStep
  createdAt: Date;
}