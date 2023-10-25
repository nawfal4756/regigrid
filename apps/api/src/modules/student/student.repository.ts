import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/utils/prisma/prisma.service';

@Injectable()
export class StudentRepository {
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
}
