import { PrismaService } from 'src/utils/prisma/prisma.service';
import { SectionsClashDTO } from 'src/core';
import { Injectable } from '@nestjs/common';
import { SemesterRepository } from './semester.repository';

@Injectable()
export class SectionsClashRepository {
  constructor(
    private prisma: PrismaService,
    private _semesterRepo: SemesterRepository,
  ) {}

  getBysectionId(sectionId: number) {
    return this.prisma.sectionsClash.findMany({
      where: {
        sectionId1: sectionId,
      },
      include: {
        section2: { include: { teacher: true } },
      },
    });
  }

  getAll() {
    return this.prisma.sectionsClash.findMany();
  }

  add(data: SectionsClashDTO) {
    return this.prisma.sectionsClash.create({
      data,
    });
  }

  update(sectionId1: number, sectionId2: number, data: SectionsClashDTO) {
    return this.prisma.sectionsClash.update({
      where: {
        sectionId1_sectionId2: {
          sectionId1,
          sectionId2,
        },
      },
      data,
    });
  }

  delete(sectionId1: number, sectionId2: number) {
    return this.prisma.sectionsClash.delete({
      where: {
        sectionId1_sectionId2: {
          sectionId1,
          sectionId2,
        },
      },
    });
  }
}
