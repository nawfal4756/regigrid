import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/utils/prisma/prisma.service';
import { BaseRepo } from './BaseRepo';
import { Teacher } from '@prisma/client';
import { TeacherDTO } from 'src/core';

@Injectable()
export class TeacherRepository implements BaseRepo<Teacher> {
  constructor(private prisma: PrismaService) {}

  async getById(email: string) {
    return this.prisma.teacher.findUnique({
      where: {
        email,
      },
    });
  }

  async getAll(campusId?: number) {
    return this.prisma.teacher.findMany({ where: { campusId } });
  }

  async add(data: TeacherDTO) {
    return this.prisma.teacher.create({
      data,
    });
  }

  async update(email: string, data: TeacherDTO) {
    return this.prisma.teacher.update({
      where: {
        email,
      },
      data,
    });
  }

  async delete(email: string) {
    return this.prisma.teacher.delete({
      where: {
        email,
      },
    });
  }
}
