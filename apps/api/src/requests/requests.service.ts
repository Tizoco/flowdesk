import { Injectable } from '@nestjs/common';
import { RequestItem } from './request.entity.js';

@Injectable()
export class RequestsService {
  // Por enquanto guardamos em memória (um array). Na próxima etapa isso vira banco de dados.
  private requests: RequestItem[] = [];

  findAll(): RequestItem[] {
    return this.requests;
  }

  create(title: string): RequestItem {
    const newRequest: RequestItem = {
      id: crypto.randomUUID(),
      title,
      requesterId: 'user-atual',
      status: 'draft',
      steps: [],
      createdAt: new Date(),
    };
    this.requests.push(newRequest);
    return newRequest;
  }
}