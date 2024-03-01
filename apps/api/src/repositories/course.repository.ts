import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/utils/prisma/prisma.service';
import { CourseAddDTO } from 'src/core';

@Injectable()
export class CourseRepository {
  constructor(private prisma: PrismaService) {}
  async getById(code: string) {
    return this.prisma.course.findUnique({
      where: {
        code,
      },
      include: {
        courseCourseType: {
          include: {
            courseType: true,
          },
        },
        coursesPreReq: true,
      },
    });
  }

  getAll() {
    return this.prisma.course.findMany({
      include: {
        courseCourseType: {
          include: {
            courseType: true,
          },
        },
        coursesPreReq: true,
      },
    });
  }

  add(data: CourseAddDTO) {
    return this.prisma.course.create({
      data: {
        code: data.code,
        name: data.name,
        description: data.description,
        creditHours: data.creditHours,
        labCourseId: data.labCourseId,
        minCreditHours: data.minCreditHours,
        courseCourseType: {
          create: data?.courseTypeIds?.map((id) => ({
            courseTypeId: id,
          })),
        },
        coursesPreReq: {
          create: data?.preReqIds?.map((id) => ({
            preRequisiteCode: id,
          })),
        },
      },
    });
  }

  async update(code: string, data: CourseAddDTO) {
    let updatedData;
    await this.prisma.$transaction(async (prisma) => {
      await prisma.courseCourseType.deleteMany({ where: { courseId: code } });
      await prisma.coursePreRequisite.deleteMany({
        where: { courseCode: code },
      });
      updatedData = await prisma.course.update({
        where: {
          code,
        },
        data: {
          code: code,
          name: data.name,
          description: data.description,
          creditHours: data.creditHours,
          labCourseId: data.labCourseId,
          minCreditHours: data.minCreditHours,
          courseCourseType: {
            create: data.courseTypeIds.map((id) => ({
              courseTypeId: id,
            })),
          },
          coursesPreReq: {
            create: data.preReqIds.map((id) => ({
              preRequisiteCode: id,
            })),
          },
        },
      });
    });

    return updatedData;
  }
  delete(code: string) {
    return this.prisma.course.delete({
      where: {
        code,
      },
      include: {
        courseCourseType: true,
        preReqForCourses: true,
      },
    });
  }
}
