import { Injectable } from '@nestjs/common';
import { StudyPlanDTO } from 'src/core';
import { StudyPlanRepository } from 'src/repositories/study-plan.repository';

@Injectable()
export class StudyPlanService {
  constructor(private _studyPlanRepo: StudyPlanRepository) {}

  async getAll() {
    return await this._studyPlanRepo.getAll();
  }

  async getById(id: number) {
    return await this._studyPlanRepo.getById(id);
  }

  async add(data: StudyPlanDTO) {
    return await this._studyPlanRepo.add(data);
  }

  async update(id: number, data: StudyPlanDTO) {
    return await this._studyPlanRepo.update(id, data);
  }

  async delete(id: number) {
    return await this._studyPlanRepo.delete(id);
  }
}
