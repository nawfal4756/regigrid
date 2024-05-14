import { Injectable } from '@nestjs/common';
import { QueueProcessor, SettingsKey, SettingsValue } from 'src/core';
import { SettingsRepository } from 'src/repositories/settings.repository';
import { SectionsClashService } from '../sections-clash/sections-clash.service';
import { Queue } from 'bull';
import { InjectQueue } from '@nestjs/bull';

@Injectable()
export class SettingsService {
  constructor(
    private _settingsRepo: SettingsRepository,
    private _sectionsClashService: SectionsClashService,
    @InjectQueue(QueueProcessor.ClashCalculationQueue)
    private clashQueue: Queue,
  ) {}

  async getCourseRegistration() {
    const res = await this.getMultiple([
      SettingsKey.CourseRegistration,
      SettingsKey.CourseRegistrationList,
    ]);

    const keyValuePairs = {};
    for (const setting of res) {
      keyValuePairs[setting.key] = setting.value;
    }

    return keyValuePairs;
  }

  getById(key: string) {
    return this._settingsRepo.getById(key);
  }

  getMultiple(keys: string[]) {
    return this._settingsRepo.getMultiple(keys);
  }

  update(key: string, value: string) {
    return this._settingsRepo.update(key, value);
  }

  async updateCourseRegistration(value: boolean) {
    if (!value) await this._sectionsClashService.calculateClashes();
    return this.update(
      SettingsKey.CourseRegistration,
      value ? SettingsValue.True : SettingsValue.False,
    );
  }

  updateCourseRegistrationList(value: boolean) {
    return this.update(
      SettingsKey.CourseRegistrationList,
      value ? SettingsValue.True : SettingsValue.False,
    );
  }

  async updateTimetableGeneration(value: boolean) {
    if (value) {
      const res = await this.clashQueue.getActiveCount();
      if (res > 1) throw new Error('Clash calculation is in progress');

      const courseRegistration = await this.getCourseRegistration();
      if (
        courseRegistration[SettingsKey.CourseRegistration] ===
          SettingsValue.True ||
        courseRegistration[SettingsKey.CourseRegistrationList] ===
          SettingsValue.True
      ) {
        throw new Error('Course registration is in progress');
      }
    }

    return this.update(
      SettingsKey.TimetableGeneration,
      value ? SettingsValue.True : SettingsValue.False,
    );
  }
}
