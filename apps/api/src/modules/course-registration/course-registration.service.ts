import { Injectable } from '@nestjs/common';
import { Prisma, Student, StudentSemester } from '@prisma/client';
import { CourseSemesterDTO } from 'src/core';
import { CourseSemesterRepository } from 'src/repositories/course-semester.repository';
import { SectionRepository } from 'src/repositories/section.repository';
import { SemesterRepository } from 'src/repositories/semester.repository';
import { StudentSemesterCoursesRepository } from 'src/repositories/student-semester-courses.repository';
import { StudentSemesterRepository } from 'src/repositories/student-semester.repository';
import { StudyPlanRepository } from 'src/repositories/study-plan.repository';

@Injectable()
export class CourseRegistrationService {
  constructor(
    private _courseSemesterRepo: CourseSemesterRepository,
    private _studyPlanRepo: StudyPlanRepository,
    private _studentSemesterRepo: StudentSemesterRepository,
    private _semesterRepo: SemesterRepository,
    private _studentSemesterCoursesRepo: StudentSemesterCoursesRepository,
    private _sectionRepository: SectionRepository,
  ) {}

  async getCourses(user: Student) {
    const { rollNumber, campusId, domainShortForm, batchId } = user;

    const semester = await this._semesterRepo.getActiveSemester();
    const courseSemesterDto = new CourseSemesterDTO();
    courseSemesterDto.campusId = campusId;
    courseSemesterDto.domainId = domainShortForm;
    courseSemesterDto.semesterId = semester.id;

    const courses =
      await this._courseSemesterRepo.getAllWithSections(courseSemesterDto);

    if (!courses.length) throw new Error('No courses found');

    const studyPlan = await this._studyPlanRepo.getByDomainAndBatch(
      domainShortForm,
      batchId,
    );

    if (!studyPlan) throw new Error('No study plan found');

    const acceptedCourses = courses.filter((course) =>
      studyPlan.courses.find((c) => c.courseId === course.courseId),
    );

    if (!acceptedCourses.length) throw new Error('No courses found');

    const studentCourses = await this.getStudentCourses(rollNumber);

    const finalCourses = acceptedCourses.filter((course) => {
      const studentCourse = studentCourses.find(
        (c) => c.courseCode === course.courseId,
      );

      if (!course.sections.some((section) => section.availableSeats > 0)) {
        (course as any).available = false;
        return true;
      }

      if (!studentCourse) {
        (course as any).available = true;
        (course as any).registered = false;
        return true;
      }

      if (studentCourse.grade === 'F' || studentCourse.grade === 'W') {
        (course as any).available = true;
        (course as any).registered = false;
        return true;
      }

      if (studentCourse.grade === 'I') {
        (course as any).available = true;
        (course as any).registered = true;
        return true;
      }
    });

    return finalCourses;
  }

  async registerCourse(user: Student, courseCode: string) {
    const { rollNumber } = user;

    const sesmester = await this._semesterRepo.getActiveSemester();
    const coursesList = await this.getCourses(user);

    if (!sesmester) throw new Error('No active semester found');

    let studentSemester: StudentSemester =
      await this._studentSemesterRepo.getByStudentIdAndSemester(
        rollNumber,
        sesmester.id,
      );

    if (!studentSemester) {
      studentSemester = await this._studentSemesterRepo.add(
        rollNumber,
        sesmester.id,
      );
    }

    const studentCourses = await this.getStudentCourses(rollNumber);

    let message = null;
    let success = false;
    const mainCourse = coursesList.find((c) => c.courseId === courseCode);
    try {
      if (mainCourse != undefined) {
        const course = studentCourses.find((c) => c.courseCode === courseCode);
        const section = mainCourse.sections.find((x) => x.availableSeats > 0);
        if (section === undefined) {
          message = 'No available seats';
        } else {
          if (course?.grade != 'I') {
            const res = await this._studentSemesterCoursesRepo.add(
              studentSemester.id,
              courseCode,
              section.id,
            );
            if (res) {
              success = true;
              await this._sectionRepository.decrementAvailableSeatsById(
                section.id,
              );
              message = 'Registered Successfully';
            } else {
              message = 'Failed to register';
            }
          } else {
            message = 'You have already registered for this course';
          }
        }
      }
    } catch (e) {
      message = e.message;
    }

    return { courseCode, success, message };
  }

  async dropCourse(user: Student, courseCode: string) {
    const { rollNumber } = user;

    const sesmester = await this._semesterRepo.getActiveSemester();

    if (!sesmester) throw new Error('No active semester found');

    const studentSemester: StudentSemester =
      await this._studentSemesterRepo.getByStudentIdAndSemester(
        rollNumber,
        sesmester.id,
      );

    if (!studentSemester) throw new Error('No student semester found');

    try {
      const course =
        await this._studentSemesterCoursesRepo.getByCourseCodeAndStudentSemesterId(
          courseCode,
          studentSemester.id,
        );
      const res = await this._studentSemesterCoursesRepo.delete(
        studentSemester.id,
        courseCode,
      );
      if (res) {
        await this._sectionRepository.incrementAvailableSeatsById(
          course.sectionId,
        );
        return { courseCode, success: true, message: 'Dropped Successfully' };
      } else {
        return { courseCode, success: false, message: 'Failed to drop' };
      }
    } catch (e) {
      if (e instanceof Prisma.PrismaClientKnownRequestError) {
        if (e.code === 'P2025') {
          return {
            courseCode,
            success: false,
            message: 'Course not found',
          };
        }
      }
      return { courseCode, success: false, message: e.message };
    }
  }

  private async getStudentCourses(rollNumber: string) {
    const studentSemester =
      await this._studentSemesterRepo.getByStudentId(rollNumber);

    const studentCourses: {
      courseCode: string;
      grade: string;
    }[] = [];
    studentSemester?.forEach((semester) => {
      semester?.studentSemesterCourses?.forEach((course) => {
        studentCourses.push({
          courseCode: course.courseCode,
          grade: course.grade,
        });
      });
    });

    return studentCourses;
  }
}
