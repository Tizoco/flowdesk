import { mockRequests } from "@/data/mock-requests";
import { RequestBoard } from "./request-board";

export default function Home() {
  return (
    <main className="max-w-3xl mx-auto p-8">
      <h1 className="text-2xl font-bold mb-6">FlowDesk — Solicitações</h1>
      <RequestBoard initialRequests={mockRequests} />
    </main>
  );
}