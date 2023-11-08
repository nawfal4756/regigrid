import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/utils/prisma/prisma.service';
import { BaseRepo } from './BaseRepo';
import { Admin } from '@prisma/client';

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

  async getByEmail(email: string): Promise<Admin> {
    return this.prisma.admin.findUnique({
      where: {
        email,
      },
      include: {
        role: true,
      },
    });
  }
}
