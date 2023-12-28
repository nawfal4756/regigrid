import { Injectable } from '@nestjs/common';
import { StudyPlanElectiveDTO } from 'src/core';
import { StudyPlanElectiveRepository } from 'src/repositories/study-plan-elective.repository';

@Injectable()
export class StudyPlanElectiveService {
  constructor(private _studyPlanElectiveRepo: StudyPlanElectiveRepository) {}

  getById(studyPlanId: number) {
    return this._studyPlanElectiveRepo.getById(studyPlanId);
  }

  getAll() {
    return this._studyPlanElectiveRepo.getAll();
  }

  add(data: StudyPlanElectiveDTO) {
    return this._studyPlanElectiveRepo.add(data);
  }

  delete(studyPlanId: number, courseTypeId: number) {
    return this._studyPlanElectiveRepo.delete(studyPlanId, courseTypeId);
  }

  deleteMany(studyPlanId: number, courseTypeIds: number[]) {
    return this._studyPlanElectiveRepo.deleteMany(studyPlanId, courseTypeIds);
  }
}
