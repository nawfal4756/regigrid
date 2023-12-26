import { Injectable } from '@nestjs/common';
import { Student } from '@prisma/client';
import { CourseSemesterDTO } from 'src/core';
import { CourseSemesterRepository } from 'src/repositories/course-semester.repository';
import { StudyPlanRepository } from 'src/repositories/study-plan.repository';

@Injectable()
export class CourseRegistrationService {
  constructor(
    private _courseSemesterRepo: CourseSemesterRepository,
    private _studyPlan: StudyPlanRepository,
  ) {}

  async getCourses(user: Student) {
    const { campusId, domainShortForm, batchId } = user;

    const courseSemesterDto = new CourseSemesterDTO();
    courseSemesterDto.campusId = campusId;
    courseSemesterDto.domainId = domainShortForm;

    const courses = await this._courseSemesterRepo.getAll(courseSemesterDto);

    if (!courses.length) throw new Error('No courses found');

    const studyPlan = await this._studyPlan.getByDomainAndBatch(
      domainShortForm,
      batchId,
    );

    if (!studyPlan) throw new Error('No study plan found');

    const acceptedCourses = courses.filter((course) =>
      studyPlan.courses.find((c) => c.courseId === course.courseId),
    );

    return { courses, studyPlan, acceptedCourses };
  }
}
