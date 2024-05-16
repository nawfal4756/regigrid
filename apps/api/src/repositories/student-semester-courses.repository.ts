import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/utils/prisma/prisma.service';

@Injectable()
export class StudentSemesterCoursesRepository {
  constructor(private prisma: PrismaService) {}

  getByCourseCodeAndStudentSemesterId(
    courseCode: string,
    studentSemesterId: number,
  ) {
    return this.prisma.studentSemesterCourses.findUnique({
      where: {
        studentSemesterId_courseCode: {
          studentSemesterId,
          courseCode,
        },
      },
    });
  }

  add(studentSemesterId: number, courseCode: string, sectionId) {
    return this.prisma.studentSemesterCourses.create({
      data: {
        studentSemesterId,
        courseCode,
        sectionId,
      },
    });
  }

  async delete(studentSemesterId: number, courseCode: string) {
    return this.prisma.studentSemesterCourses.delete({
      where: {
        studentSemesterId_courseCode: {
          studentSemesterId,
          courseCode,
        },
      },
    });
  }
}
