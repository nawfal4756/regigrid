import { ScheduledClass } from '@prisma/client';
import { BaseRepo } from './BaseRepo';
import { PrismaService } from 'src/utils/prisma/prisma.service';
import { ScheduledClassDTO } from 'src/core/dto/scheduledclass/ScheduledClass.dto';
import { Injectable } from '@nestjs/common';

@Injectable()
export class ScheduledClassRepository implements BaseRepo<ScheduledClass> {
  constructor(private prisma: PrismaService) {}

  getById(id: number) {
    return this.prisma.scheduledClass.findUnique({ where: { id } });
  }

  getByCampusIdAndDayId(campusId: number, dayId: number) {
    return this.prisma.scheduledClass.findMany({
      where: { slot: { campusId, dayId } },
    });
  }

  getBySlotId(slotId: number) {
    return this.prisma.scheduledClass.findMany({
      where: { slotId },
      include: { section: { include: { teacher: true } } },
    });
  }

  getAll() {
    return this.prisma.scheduledClass.findMany();
  }

  add(data: ScheduledClassDTO) {
    return this.prisma.scheduledClass.create({ data });
  }

  update(id: number, data: ScheduledClassDTO) {
    return this.prisma.scheduledClass.update({ where: { id }, data });
  }

  delete(id: number) {
    return this.prisma.scheduledClass.delete({ where: { id } });
  }
}
