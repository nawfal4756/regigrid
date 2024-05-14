import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/utils/prisma/prisma.service';

@Injectable()
export class TimetableViewRepository {
  constructor(private prisma: PrismaService) {}

  async getTimetable(studentRollNumber: string) {}
}
