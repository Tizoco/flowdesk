import { RequestItem } from "@/types/request";

export const mockRequests: RequestItem[] = [
  {
    id: "1",
    title: "Reembolso de viagem - Cuiabá",
    requesterId: "user-42",
    status: "pending",
    steps: [{ id: "s1", approverId: "user-10", order: 1 }],
    createdAt: new Date("2026-11-20"),
  },
  {
    id: "2",
    title: "Compra de licença Figma",
    requesterId: "user-7",
    status: "approved",
    steps: [
      { id: "s2", approverId: "user-10", order: 1, decision: "approved", decidedAt: new Date("2026-11-22") },
    ],
    createdAt: new Date("2026-11-18"),
  },
  {
    id: "3",
    title: "Férias - dezembro",
    requesterId: "user-5",
    status: "rejected",
    steps: [
      { id: "s3", approverId: "user-10", order: 1, decision: "rejected", decidedAt: new Date("2026-11-25") },
    ],
    createdAt: new Date("2026-11-15"),
  },
];