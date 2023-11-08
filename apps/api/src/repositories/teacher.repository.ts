import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/utils/prisma/prisma.service';
import { BaseRepo } from './BaseRepo';

@Injectable()
export class TeacherRepository implements BaseRepo {
  constructor(private prisma: PrismaService) {}

  async getById(id: number) {
    return this.prisma.teacher.findUnique({
      where: {
        id,
      },
    });
  }

  async getByEmail(email: string) {
    return this.prisma.teacher.findUnique({
      where: {
        email,
      },
    });
  }
}
