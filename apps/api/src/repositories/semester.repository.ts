import { Semester } from '@prisma/client';
import { BaseRepo } from './BaseRepo';
import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/utils/prisma/prisma.service';
import { SemesterDTO } from 'src/core';

@Injectable()
export class SemesterRepository implements BaseRepo<Semester> {
  constructor(private prisma: PrismaService) {}

  getById(id: number) {
    return this.prisma.semester.findUnique({
      where: {
        id,
      },
    });
  }

  getAll() {
    return this.prisma.semester.findMany();
  }

  getActiveSemester() {
    return this.prisma.semester.findFirst({
      where: {
        active: true,
      },
    });
  }

  add(data: SemesterDTO) {
    return this.prisma.semester.create({
      data,
    });
  }

  update(id: number, data: SemesterDTO) {
    return this.prisma.semester.update({
      where: {
        id,
      },
      data,
    });
  }

  delete(id: number) {
    return this.prisma.semester.delete({
      where: {
        id,
      },
    });
  }
}
