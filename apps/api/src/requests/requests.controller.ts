import { Body, Controller, Get, Post } from '@nestjs/common';
import { RequestsService } from './requests.service.js';
import type { RequestItem } from './request.entity.js';

@Controller('requests')
export class RequestsController {
  constructor(private readonly requestsService: RequestsService) {}

  @Get()
  findAll(): RequestItem[] {
    return this.requestsService.findAll();
  }

  @Post()
  create(@Body('title') title: string): RequestItem {
    return this.requestsService.create(title);
  }
}