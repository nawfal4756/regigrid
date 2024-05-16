import { Injectable } from '@nestjs/common';
import { ScheduledClassDTO } from 'src/core/dto/scheduledclass/ScheduledClass.dto';
import { ScheduledClassRepository } from 'src/repositories/scheduled-class.repository';
import { SectionsClashService } from '../sections-clash/sections-clash.service';
import { ScheduledClass, SectionsClash } from '@prisma/client';
import { ScheduledClassEntity } from 'src/core/entities/ScheduledClass.entity';
import { SectionsClashEntity } from 'src/core';

interface Clash {
  clash: boolean;
  message?: string;
}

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
        const res: Clash = this.checkClash(scheduledClasses[index], sections);
        if (res.clash) {
          throw new Error(res.message);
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

  private checkClash(
    scheduledClasses: ScheduledClass,
    sections: SectionsClash[],
  ) {
    for (let index = 0; index < sections.length; index++) {
      const element = sections[index];

      if (element.sectionId2 === scheduledClasses.sectionId) {
        return {
          clash: true,
          message: 'Section has clash with another section',
        };
      }

      if (
        (element as SectionsClashEntity).section2.teacher.email ===
        (scheduledClasses as ScheduledClassEntity).section.teacher.email
      ) {
        return {
          clash: true,
          message: 'Section has clash with another section of same teacher',
        };
      }
    }

    return { clash: false };
  }
}
