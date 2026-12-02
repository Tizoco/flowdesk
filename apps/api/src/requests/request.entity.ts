export type RequestStatus = "draft" | "pending" | "approved" | "rejected";

export interface ApprovalStep {
  id: string;
  approverId: string;
  order: number;
  decision?: "approved" | "rejected";
  decidedAt?: Date;
}

export interface RequestItem {
  id: string;
  title: string;
  requesterId: string;
  status: RequestStatus;
  steps: ApprovalStep[];
  createdAt: Date;
}