import { Section } from '@prisma/client';
import { BaseRepo } from './BaseRepo';
import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/utils/prisma/prisma.service';
import { SectionDTO } from 'src/core';

@Injectable()
export class SectionRepository implements BaseRepo<Section> {
  constructor(private prisma: PrismaService) {}

  getById(id: number): Promise<Section> {
    return this.prisma.section.findUnique({
      where: { id },
      include: { teacher: true },
    });
  }

  getByCourseSemesterId(courseSemesterId: number): Promise<Section[]> {
    return this.prisma.section.findMany({
      where: { courseSemesterId },
      include: { teacher: true },
    });
  }

  getAll(): Promise<Section[]> {
    return this.prisma.section.findMany({
      include: { courseSemester: true, teacher: true },
    });
  }

  add(data: SectionDTO): Promise<Section> {
    return this.prisma.section.create({ data });
  }

  update(id: number, data: SectionDTO): Promise<Section> {
    return this.prisma.section.update({ where: { id }, data });
  }

  delete(id: number): Promise<Section> {
    return this.prisma.section.delete({ where: { id } });
  }
}
