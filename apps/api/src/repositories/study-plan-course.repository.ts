import { Injectable } from '@nestjs/common';
import { StudyPlanCourseDTO } from 'src/core';
import { PrismaService } from 'src/utils/prisma/prisma.service';

@Injectable()
export class StudyPlanCourseRepository {
  constructor(private prisma: PrismaService) {}

  getById(studyPlanId: number) {
    return this.prisma.studyPlanCourse.findMany({
      where: {
        studyPlanId,
      },
      include: {
        course: true,
      },
    });
  }

  getAll() {
    return this.prisma.studyPlanCourse.findMany();
  }

  add(data: StudyPlanCourseDTO) {
    return this.prisma.studyPlanCourse.create({ data });
  }

  delete(studyPlanId: number, courseId: string) {
    return this.prisma.studyPlanCourse.delete({
      where: {
        studyPlanId_courseId: {
          studyPlanId,
          courseId,
        },
      },
    });
  }

  deleteMany(studyPlanId: number, courseIds: string[]) {
    return this.prisma.studyPlanCourse.deleteMany({
      where: {
        studyPlanId,
        courseId: {
          in: courseIds,
        },
      },
    });
  }
}
