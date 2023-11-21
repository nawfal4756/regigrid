import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/utils/prisma/prisma.service';
import { BaseRepo } from './BaseRepo';
import { StudentModel } from 'types';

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
}
