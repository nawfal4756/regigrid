import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/utils/prisma/prisma.service';
import { SemesterRepository } from './semester.repository';

@Injectable()
export class TimetableViewRepository {
  constructor(
    private prisma: PrismaService,
    private _semesterRepo: SemesterRepository,
  ) {}

  async getStudentTimetable(studentRollNumber: string) {
    const semester = await this._semesterRepo.getActiveSemester();
    const studentSemester = await this.prisma.studentSemester.findFirst({
      where: {
        studentRollNumber,
        semesterId: semester.id,
      },
      include: {
        studentSemesterCourses: {
          include: {
            section: {
              select: { scheduledClasses: true },
              include: {
                scheduledClasses: {
                  select: { slot: true, venue: true },
                  include: {
                    slot: { select: { day: true }, include: { day: true } },
                    venue: true,
                  },
                },
              },
            },
          },
        },
      },
    });
  }
}
