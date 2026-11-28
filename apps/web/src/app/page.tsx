import { mockRequests } from "@/data/mock-requests";
import { RequestStatus } from "@/types/request";

// Função auxiliar: devolve a cor do badge conforme o status
function statusColor(status: RequestStatus): string {
  const colors: Record<RequestStatus, string> = {
    draft: "bg-gray-200 text-gray-800",
    pending: "bg-yellow-100 text-yellow-800",
    approved: "bg-green-100 text-green-800",
    rejected: "bg-red-100 text-red-800",
  };
  return colors[status];
}

export default function Home() {
  return (
    <main className="max-w-3xl mx-auto p-8">
      <h1 className="text-2xl font-bold mb-6">FlowDesk — Solicitações</h1>

      <ul className="space-y-3">
        {mockRequests.map((request) => (
          <li
            key={request.id}
            className="border rounded-lg p-4 flex items-center justify-between"
          >
            <div>
              <p className="font-medium">{request.title}</p>
              <p className="text-sm text-gray-500">
                Criado em {request.createdAt.toLocaleDateString("pt-BR")}
              </p>
            </div>
            <span
              className={`text-xs px-2 py-1 rounded-full ${statusColor(request.status)}`}
            >
              {request.status}
            </span>
          </li>
        ))}
      </ul>
    </main>
  );
}