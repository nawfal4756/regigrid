import { Injectable } from '@nestjs/common';
import { Batch } from '@prisma/client';
import { BaseRepo } from './BaseRepo';
import { PrismaService } from 'src/utils/prisma/prisma.service';
import { BatchDTO } from 'src/core';

@Injectable()
export class BatchRepository implements BaseRepo<Batch> {
  constructor(private prisma: PrismaService) {}
  getById(id: number) {
    return this.prisma.batch.findUnique({
      where: {
        id,
      },
    });
  }

  getAll() {
    return this.prisma.batch.findMany();
  }

  add(data: BatchDTO) {
    return this.prisma.batch.create({
      data,
    });
  }

  update(id: number, data: BatchDTO) {
    return this.prisma.batch.update({
      where: {
        id,
      },
      data,
    });
  }

  delete(id: number) {
    return this.prisma.batch.delete({
      where: {
        id,
      },
    });
  }
}
