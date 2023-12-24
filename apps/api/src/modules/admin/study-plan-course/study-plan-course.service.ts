import { Injectable } from '@nestjs/common';
import { StudyPlanCourseDTO } from 'src/core';
import { StudyPlanCourseRepository } from 'src/repositories/study-plan-course.repository';

@Injectable()
export class StudyPlanCourseService {
  constructor(private _studyPlanCourseRepo: StudyPlanCourseRepository) {}

  getById(studyPlanId: number) {
    return this._studyPlanCourseRepo.getById(studyPlanId);
  }

  getAll() {
    return this._studyPlanCourseRepo.getAll();
  }

  add(data: StudyPlanCourseDTO) {
    return this._studyPlanCourseRepo.add(data);
  }

  delete(studyPlanId: number, courseId: string) {
    return this._studyPlanCourseRepo.delete(studyPlanId, courseId);
  }

  deleteMany(studyPlanId: number, courseIds: string[]) {
    return this._studyPlanCourseRepo.deleteMany(studyPlanId, courseIds);
  }
}
