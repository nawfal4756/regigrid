import { Injectable } from '@nestjs/common';
import { Course } from '@prisma/client';
import { BaseRepo } from './BaseRepo';
import { PrismaService } from 'src/utils/prisma/prisma.service';
import { CourseDTO } from 'src/core';

@Injectable()
export class CourseRepository implements BaseRepo<Course> {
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

  add(data: CourseDTO) {
    return this.prisma.course.create({
      data,
    });
  }

  update(code: string, data: CourseDTO) {
    return this.prisma.course.update({
      where: {
        code,
      },
      data,
    });
  }
  delete(code: string) {
    return this.prisma.course.delete({
      where: {
        code,
      },
    });
  }
}
