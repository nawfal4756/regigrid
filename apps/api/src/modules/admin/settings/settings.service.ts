import { Injectable } from '@nestjs/common';
import { SettingsKey, SettingsValue } from 'src/core';
import { SettingsRepository } from 'src/repositories/settings.repository';

@Injectable()
export class SettingsService {
  constructor(private _settingsRepo: SettingsRepository) {}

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

  updateCourseRegistration(value: boolean) {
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
}
