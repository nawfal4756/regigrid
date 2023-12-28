import { PrismaService } from 'src/utils/prisma/prisma.service';
import { StudyPlanElectiveDTO } from 'src/core';
import { Injectable } from '@nestjs/common';

@Injectable()
export class StudyPlanElectiveRepository {
  constructor(private prisma: PrismaService) {}

  getById(studyPlanId: number) {
    return this.prisma.studyPlanElective.findMany({
      where: {
        studyPlanId,
      },
      include: {
        courseType: true,
      },
    });
  }

  getAll() {
    return this.prisma.studyPlanElective.findMany();
  }

  add(data: StudyPlanElectiveDTO) {
    return this.prisma.studyPlanElective.create({ data });
  }

  delete(studyPlanId: number, courseTypeId: number) {
    return this.prisma.studyPlanElective.delete({
      where: {
        studyPlanId_courseTypeId: {
          studyPlanId,
          courseTypeId,
        },
      },
    });
  }

  deleteMany(studyPlanId: number, courseTypeIds: number[]) {
    return this.prisma.studyPlanElective.deleteMany({
      where: {
        studyPlanId,
        courseTypeId: {
          in: courseTypeIds,
        },
      },
    });
  }
}
