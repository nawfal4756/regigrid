import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/utils/prisma/prisma.service';

@Injectable()
export class StudentSemesterRepository {
  constructor(private prisma: PrismaService) {}

  getByStudentId(studentId: string) {
    return this.prisma.studentSemester.findMany({
      where: {
        studentRollNumber: studentId,
      },
      include: {
        studentSemesterCourses: true,
      },
    });
  }

  getByStudentIdAndSemester(studentId: string, semesterId: number) {
    return this.prisma.studentSemester.findFirst({
      where: {
        studentRollNumber: studentId,
        semesterId,
      },
      include: {
        studentSemesterCourses: true,
      },
    });
  }

  add(studentId: string, semesterId: number) {
    return this.prisma.studentSemester.create({
      data: {
        studentRollNumber: studentId,
        semesterId,
      },
    });
  }
}
