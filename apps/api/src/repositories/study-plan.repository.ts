import { Injectable } from '@nestjs/common';
import { StudyPlanDTO } from 'src/core';
import { PrismaService } from 'src/utils/prisma/prisma.service';
import { BaseRepo } from './BaseRepo';
import { StudyPlan } from '@prisma/client';

@Injectable()
export class StudyPlanRepository implements BaseRepo<StudyPlan> {
  constructor(private prisma: PrismaService) {}

  getAll() {
    return this.prisma.studyPlan.findMany({
      include: { domain: true, batch: true },
    });
  }

  getByDomainAndBatch(domainId: string, batchId: number) {
    return this.prisma.studyPlan.findFirst({
      where: {
        shortForm: domainId,
        batchId,
      },
      include: {
        courses: true,
        studyPlanElective: true,
      },
    });
  }

  getById(id: number) {
    return this.prisma.studyPlan.findUnique({
      where: {
        id,
      },
      include: { domain: true, batch: true },
    });
  }

  add(data: StudyPlanDTO) {
    return this.prisma.studyPlan.create({ data });
  }

  update(id: number, data: StudyPlanDTO) {
    return this.prisma.studyPlan.update({
      where: {
        id,
      },
      data,
    });
  }

  delete(id: number) {
    return this.prisma.studyPlan.delete({
      where: {
        id,
      },
    });
  }
}
