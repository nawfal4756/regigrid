import { Injectable } from '@nestjs/common';
import { RoleDTO, RoleEntity } from 'src/core';
import { PrismaService } from 'src/utils/prisma/prisma.service';

@Injectable()
export class RolesRepository {
  constructor(private prisma: PrismaService) {}

  async getAll(): Promise<RoleEntity[]> {
    return this.prisma.roles.findMany();
  }

  async getById(id: number) {
    return this.prisma.roles.findUnique({
      where: {
        id,
      },
    });
  }

  async add(data: RoleDTO) {
    return this.prisma.roles.create({
      data,
    });
  }

  async update(id: number, data: RoleDTO) {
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
