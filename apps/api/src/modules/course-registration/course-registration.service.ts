import { Injectable } from '@nestjs/common';
import { Student } from '@prisma/client';
import { CourseSemesterDTO } from 'src/core';
import { CourseSemesterRepository } from 'src/repositories/course-semester.repository';
import { StudentSemesterRepository } from 'src/repositories/student-semester.repository';
import { StudyPlanRepository } from 'src/repositories/study-plan.repository';

@Injectable()
export class CourseRegistrationService {
  constructor(
    private _courseSemesterRepo: CourseSemesterRepository,
    private _studyPlanRepo: StudyPlanRepository,
    private _studentSemesterRepo: StudentSemesterRepository,
  ) {}

  async getCourses(user: Student) {
    const { rollNumber, campusId, domainShortForm, batchId } = user;

    const courseSemesterDto = new CourseSemesterDTO();
    courseSemesterDto.campusId = campusId;
    courseSemesterDto.domainId = domainShortForm;

    const courses = await this._courseSemesterRepo.getAll(courseSemesterDto);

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

    const studentSemester =
      await this._studentSemesterRepo.getByStudentId(rollNumber);

    const studentCourses = [];
    studentSemester?.forEach((semester) => {
      semester?.studentSemesterCourses?.forEach((course) => {
        studentCourses.push({
          courseCode: course.courseCode,
          grade: course.grade,
        });
      });
    });

    const finalCourses = acceptedCourses.filter((course) => {
      const studentCourse = studentCourses.find(
        (c) => c.courseCode === course.courseId,
      );

      if (!studentCourse) return true;

      if (studentCourse.grade === 'F' || studentCourse.grade === 'I')
        return true;
    });

    return finalCourses;
  }
}
