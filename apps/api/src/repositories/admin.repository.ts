import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/utils/prisma/prisma.service';
import { BaseRepo } from './BaseRepo';
import { Admin } from '@prisma/client';
import { AdminDTO } from 'src/core';

@Injectable()
export class AdminRepository implements BaseRepo<Admin> {
  constructor(private prisma: PrismaService) {}

  async getById(email: string): Promise<Admin> {
    return this.prisma.admin.findUnique({
      where: {
        email,
      },
      include: {
        role: true,
      },
    });
  }

  async getAll() {
    return this.prisma.admin.findMany({
      include: {
        role: true,
      },
    });
  }

  async add(data: AdminDTO) {
    return this.prisma.admin.create({
      data,
    });
  }

  async update(email: string, data: AdminDTO) {
    return this.prisma.admin.update({
      where: {
        email,
      },
      data,
    });
  }

  async delete(email: string) {
    return this.prisma.admin.delete({
      where: {
        email,
      },
    });
  }
}
