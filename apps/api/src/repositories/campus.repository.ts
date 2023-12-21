import { Injectable } from '@nestjs/common';
import { Campus } from '@prisma/client';
import { BaseRepo } from './BaseRepo';
import { PrismaService } from 'src/utils/prisma/prisma.service';
import { CampusDTO } from 'src/core';

@Injectable()
export class CampusRepository implements BaseRepo<Campus> {
  constructor(private prisma: PrismaService) {}
  getById(id: number) {
    return this.prisma.campus.findUnique({
      where: {
        id,
      },
      include: {
        city: true,
      },
    });
  }

  getAll() {
    return this.prisma.campus.findMany({
      include: {
        city: true,
      },
    });
  }

  add(data: CampusDTO) {
    return this.prisma.campus.create({
      data,
    });
  }

  update(id: number, data: CampusDTO) {
    return this.prisma.campus.update({
      where: {
        id,
      },
      data,
    });
  }

  delete(id: number) {
    return this.prisma.campus.delete({
      where: {
        id,
      },
    });
  }
}
