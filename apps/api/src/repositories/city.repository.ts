import { City } from '@prisma/client';
import { BaseRepo } from './BaseRepo';
import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/utils/prisma/prisma.service';
import { CityDTO } from 'src/core';

@Injectable()
export class CityRepository implements BaseRepo<City> {
  constructor(private prisma: PrismaService) {}

  getById(id: number) {
    return this.prisma.city.findUnique({ where: { id } });
  }

  getAll() {
    return this.prisma.city.findMany();
  }

  add(data: CityDTO) {
    return this.prisma.city.create({ data });
  }

  update(id: number, data: CityDTO) {
    return this.prisma.city.update({ where: { id }, data });
  }

  delete(id: number) {
    return this.prisma.city.delete({ where: { id } });
  }
}
