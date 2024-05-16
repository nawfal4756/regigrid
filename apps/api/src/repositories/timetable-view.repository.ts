import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/utils/prisma/prisma.service';
import { SemesterRepository } from './semester.repository';

@Injectable()
export class TimetableViewRepository {
  constructor(
    private prisma: PrismaService,
    private _semesterRepo: SemesterRepository,
  ) {}

  async getStudentTimetableByRollNumber(studentRollNumber: string) {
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
              include: {
                scheduledClasses: {
                  include: {
                    slot: { include: { day: true } },
                    venue: true,
                  },
                },
              },
            },
          },
        },
      },
    });
    return studentSemester;
  }
}
