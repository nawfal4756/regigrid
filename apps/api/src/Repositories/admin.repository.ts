import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/utils/prisma/prisma.service';
import { BaseRepo } from './BaseRepo';

@Injectable()
export class AdminRepository implements BaseRepo {
  constructor(private prisma: PrismaService) {}

  async getById(id: number) {
    return this.prisma.admin.findUnique({
      where: {
        id,
      },
    });
  }

  async getByEmail(email: string) {
    return this.prisma.admin.findUnique({
      where: {
        email,
      },
    });
  }
}
