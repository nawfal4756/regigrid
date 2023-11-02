import { Injectable } from '@nestjs/common';
import { Roles } from '@prisma/client';
import { PrismaService } from 'src/utils/prisma/prisma.service';

@Injectable()
export class RolesRepository {
  constructor(private prisma: PrismaService) {}

  async getAll() {
    return this.prisma.roles.findMany();
  }

  async getById(id: number) {
    return this.prisma.roles.findUnique({
      where: {
        id,
      },
    });
  }

  async add(data: Roles) {
    return this.prisma.roles.create({
      data,
    });
  }

  async update(id: number, data: Roles) {
    return this.prisma.roles.update({
      where: {
        id,
      },
      data,
    });
  }

  async delete(id: number) {
    return this.prisma.roles.delete({
      where: {
        id,
      },
    });
  }
}
