import { Injectable } from '@nestjs/common';
import { ScheduledClassDTO } from 'src/core/dto/scheduledclass/ScheduledClass.dto';
import { ScheduledClassRepository } from 'src/repositories/scheduled-class.repository';
import { SectionsClashService } from '../sections-clash/sections-clash.service';

@Injectable()
export class ScheduledClassService {
  constructor(
    private _scheduledClassRepo: ScheduledClassRepository,
    private _sectionsClashService: SectionsClashService,
  ) {}

  async getAll() {
    return await this._scheduledClassRepo.getAll();
  }

  async getById(id: number) {
    return await this._scheduledClassRepo.getById(id);
  }

  async getByCampusIdAndDayId(campusId: number, dayId: number) {
    return await this._scheduledClassRepo.getByCampusIdAndDayId(
      campusId,
      dayId,
    );
  }

  async getBySlotId(slotId: number) {
    return await this._scheduledClassRepo.getBySlotId(slotId);
  }

  async add(data: ScheduledClassDTO) {
    const scheduledClasses = await this.getBySlotId(data.slotId);
    if (scheduledClasses.length > 0) {
      const sections = await this._sectionsClashService.getBysectionId(
        data.sectionId,
      );

      for (let index = 0; index < scheduledClasses.length; index++) {
        if (
          sections.some(
            (section) =>
              section.sectionId2 === scheduledClasses[index].sectionId,
          )
        ) {
          throw new Error('Section has clash with another section');
        }
      }
    }
    return await this._scheduledClassRepo.add(data);
  }

  async update(id: number, data: ScheduledClassDTO) {
    return await this._scheduledClassRepo.update(id, data);
  }

  async delete(id: number) {
    const res = await this.getById(id);
    if (!res) return null;
    return await this._scheduledClassRepo.delete(id);
  }
}
