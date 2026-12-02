"use client";

import { useState } from "react";
import { RequestItem, RequestStatus } from "@/types/request";
import { NewRequestForm } from "./new-request-form";

function statusColor(status: RequestStatus): string {
  const colors: Record<RequestStatus, string> = {
    draft: "bg-gray-200 text-gray-800",
    pending: "bg-yellow-100 text-yellow-800",
    approved: "bg-green-100 text-green-800",
    rejected: "bg-red-100 text-red-800",
  };
  return colors[status];
}

interface RequestBoardProps {
  initialRequests: RequestItem[];
}

export function RequestBoard({ initialRequests }: RequestBoardProps) {
  const [requests, setRequests] = useState<RequestItem[]>(initialRequests);

  function handleCreate(title: string) {
    const newRequest: RequestItem = {
      id: crypto.randomUUID(), // gera um id único no navegador
      title,
      requesterId: "user-atual", // por enquanto fixo, depois vem da autenticação
      status: "draft",
      steps: [],
      createdAt: new Date(),
    };

    // nunca alteramos o array diretamente — criamos um novo, com o item novo na frente
    setRequests((current) => [newRequest, ...current]);
  }

  return (
    <>
      <NewRequestForm onCreate={handleCreate} />

      <ul className="space-y-3">
        {requests.map((request) => (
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
    </>
  );
}