import { Injectable } from '@nestjs/common';
import { CourseExchangeAddDTO } from 'src/core';
import { PrismaService } from 'src/utils/prisma/prisma.service';
import { SemesterRepository } from './semester.repository';

@Injectable()
export class CourseExchangeRepository {
  constructor(
    private prisma: PrismaService,
    private _semester: SemesterRepository,
  ) {}

  getById(id: number) {
    return this.prisma.peerToPeerCourseExchange.findUnique({ where: { id } });
  }

  getByUserAndKey(rollNumber: string, key: string) {
    return this.prisma.peerToPeerCourseExchange.findUnique({
      where: { studentTakingRollNumber: rollNumber, key },
      include: { givingCourse: true, takingCourse: true },
    });
  }

  add(data: CourseExchangeAddDTO) {
    return this.prisma.peerToPeerCourseExchange.create({
      data,
    });
  }

  async exchangeCourse(id: number) {
    await this.prisma.$transaction(async (tx) => {
      const exchange = await tx.peerToPeerCourseExchange.findUnique({
        where: { id },
      });
      const semester = await this._semester.getActiveSemester();

      if (!semester) throw new Error('No active semester found');

      const givingStudentCourses = await tx.studentSemester.findUnique({
        where: {
          studentRollNumber_semesterId: {
            studentRollNumber: exchange.studentGivingRollNumber,
            semesterId: semester.id,
          },
        },
        include: {
          studentSemesterCourses: { include: { section: true } },
        },
      });
      const takingStudentCourses = await tx.studentSemester.findUnique({
        where: {
          studentRollNumber_semesterId: {
            studentRollNumber: exchange.studentTakingRollNumber,
            semesterId: semester.id,
          },
        },
        include: {
          studentSemesterCourses: { include: { section: true } },
        },
      });

      const givingStudentCourse =
        givingStudentCourses.studentSemesterCourses.find(
          (c) => c.courseCode === exchange.givingCourseCode,
        );
      const takingStudentCourse =
        takingStudentCourses.studentSemesterCourses.find(
          (c) => c.courseCode === exchange.takingCourseCode,
        );

      if (!givingStudentCourse || !takingStudentCourse)
        throw new Error('Invalid exchange');

      await tx.studentSemesterCourses.delete({
        where: { id: givingStudentCourse.id },
      });
      await tx.studentSemesterCourses.delete({
        where: { id: takingStudentCourse.id },
      });

      await tx.studentSemesterCourses.create({
        data: {
          studentSemesterId: givingStudentCourses.id,
          courseCode: exchange.takingCourseCode,
          sectionId: givingStudentCourse.sectionId,
        },
      });

      await tx.studentSemesterCourses.create({
        data: {
          studentSemesterId: takingStudentCourses.id,
          courseCode: exchange.givingCourseCode,
          sectionId: takingStudentCourse.sectionId,
        },
      });

      await tx.peerToPeerCourseExchange.update({
        where: { id },
        data: { exchangeStatus: true },
      });
    });
  }
}
