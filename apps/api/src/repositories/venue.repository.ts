import { Venue } from '@prisma/client';
import { BaseRepo } from './BaseRepo';
import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/utils/prisma/prisma.service';
import { VenueDTO } from 'src/core';

@Injectable()
export class VenueRepository implements BaseRepo<Venue> {
  constructor(private prisma: PrismaService) {}

  getById(id: number) {
    return this.prisma.venue.findUnique({
      where: { id },
      include: { campus: true },
    });
  }

  getByCampusId(campusId: number) {
    return this.prisma.venue.findMany({
      where: { campusId },
    });
  }

  getAll() {
    return this.prisma.venue.findMany({ include: { campus: true } });
  }

  add(data: VenueDTO) {
    return this.prisma.venue.create({ data });
  }

  update(id: number, data: VenueDTO) {
    return this.prisma.venue.update({ where: { id }, data });
  }

  delete(id: number) {
    return this.prisma.venue.delete({ where: { id } });
  }
}
