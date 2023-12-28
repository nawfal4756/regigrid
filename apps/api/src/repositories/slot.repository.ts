import { Slot } from '@prisma/client';
import { BaseRepo } from './BaseRepo';
import { PrismaService } from 'src/utils/prisma/prisma.service';
import { SlotDTO } from 'src/core';
import { Injectable } from '@nestjs/common';

@Injectable()
export class SlotRepository implements BaseRepo<Slot> {
  constructor(private prisma: PrismaService) {}

  getById(id: number) {
    return this.prisma.slot.findUnique({
      where: { id },
      include: { campus: true, day: true },
    });
  }

  getAll() {
    return this.prisma.slot.findMany({ include: { campus: true, day: true } });
  }

  add(data: SlotDTO) {
    return this.prisma.slot.create({ data });
  }

  update(id: number, data: SlotDTO) {
    return this.prisma.slot.update({ where: { id }, data });
  }

  delete(id: number) {
    return this.prisma.slot.delete({ where: { id } });
  }
}
