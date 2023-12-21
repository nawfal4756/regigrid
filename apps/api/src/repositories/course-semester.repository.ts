import { Injectable } from '@nestjs/common';
import { CourseSemesterDTO } from 'src/core';
import { PrismaService } from 'src/utils/prisma/prisma.service';

@Injectable()
export class CourseSemesterRepository {
  constructor(private prisma: PrismaService) {}

  getAll(data: CourseSemesterDTO) {
    return this.prisma.courseSemester.findMany({
      where: {
        campusId: data.campusId,
        semesterId: data.semesterId,
        domainId: data.domainId,
      },
      include: {
        course: true,
        semester: true,
        campus: true,
      },
    });
  }

  add(data: CourseSemesterDTO) {
    return this.prisma.courseSemester.create({ data });
  }

  delete(data: CourseSemesterDTO) {
    const { courseId, semesterId, campusId } = data;

    return this.prisma.courseSemester.delete({
      where: {
        courseId_semesterId_campusId: {
          courseId,
          semesterId,
          campusId,
        },
      },
    });
  }
}
