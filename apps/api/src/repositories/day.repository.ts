import { Day } from '@prisma/client';
import { BaseRepo } from './BaseRepo';
import { PrismaService } from 'src/utils/prisma/prisma.service';
import { DayDTO } from 'src/core';
import { Injectable } from '@nestjs/common';

@Injectable()
export class DayRepository implements BaseRepo<Day> {
  constructor(private prisma: PrismaService) {}

  getById(id: number) {
    return this.prisma.day.findUnique({
      where: { id },
      include: { campus: true },
    });
  }

  getAll(campusId?: number) {
    return this.prisma.day.findMany({
      where: { campusId },
      include: { campus: true },
    });
  }

  add(data: DayDTO) {
    return this.prisma.day.create({ data });
  }

  update(id: number, data: DayDTO) {
    return this.prisma.day.update({ where: { id }, data });
  }

  delete(id: number) {
    return this.prisma.day.delete({ where: { id } });
  }
}
