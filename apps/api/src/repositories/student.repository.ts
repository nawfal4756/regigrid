import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/utils/prisma/prisma.service';
import { BaseRepo } from './BaseRepo';
import { StudentModel } from 'types';
import { StudentDTO } from 'src/core';

@Injectable()
export class StudentRepository implements BaseRepo<StudentModel> {
  constructor(private prisma: PrismaService) {}

  async getAll() {
    return this.prisma.student.findMany();
  }

  async getById(id: string) {
    return this.prisma.student.findUnique({
      where: {
        rollNumber: id,
      },
    });
  }

  async getByEmail(email: string) {
    return this.prisma.student.findUnique({
      where: {
        email,
      },
    });
  }

  async add(data: StudentDTO) {
    return this.prisma.student.create({
      data,
    });
  }

  async update(id: string, data: StudentDTO) {
    return this.prisma.student.update({
      where: {
        rollNumber: id,
      },
      data,
    });
  }

  async delete(id: string) {
    return this.prisma.student.delete({
      where: {
        rollNumber: id,
      },
    });
  }
}
