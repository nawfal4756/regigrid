import { Injectable } from '@nestjs/common';
import { BaseRepo } from './BaseRepo';
import { Domain } from '@prisma/client';
import { PrismaService } from 'src/utils/prisma/prisma.service';
import { DomainDTO } from 'src/core';

@Injectable()
export class DomainRepository implements BaseRepo<Domain> {
  constructor(private prisma: PrismaService) {}

  getById(shortForm: string) {
    return this.prisma.domain.findUnique({ where: { shortForm } });
  }

  getAll() {
    return this.prisma.domain.findMany();
  }

  add(data: DomainDTO) {
    return this.prisma.domain.create({ data });
  }

  update(shortForm: string, data: any) {
    return this.prisma.domain.update({ where: { shortForm }, data });
  }

  delete(shortForm: string) {
    return this.prisma.domain.delete({ where: { shortForm } });
  }
}
