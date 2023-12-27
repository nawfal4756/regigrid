import { CourseType } from '@prisma/client';
import { BaseRepo } from './BaseRepo';
import { PrismaService } from 'src/utils/prisma/prisma.service';
import { CourseTypeDTO } from 'src/core';
import { Injectable } from '@nestjs/common';

@Injectable()
export class CourseTypeRepository implements BaseRepo<CourseType> {
  constructor(private prisma: PrismaService) {}

  getById(id: number) {
    return this.prisma.courseType.findUnique({
      where: {
        id,
      },
    });
  }

  getAll() {
    return this.prisma.courseType.findMany();
  }

  add(data: CourseTypeDTO) {
    return this.prisma.courseType.create({
      data,
    });
  }

  update(id: number, data: CourseTypeDTO) {
    return this.prisma.courseType.update({
      where: {
        id,
      },
      data,
    });
  }

  delete(id: number) {
    return this.prisma.courseType.delete({
      where: {
        id,
      },
    });
  }
}
