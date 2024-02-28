import { Injectable } from '@nestjs/common';
import { SettingsRepository } from 'src/repositories/settings.repository';

@Injectable()
export class SettingsService {
  constructor(private _settingsRepo: SettingsRepository) {}

  getById(key: string) {
    return this._settingsRepo.getById(key);
  }

  getMultiple(keys: string[]) {
    return this._settingsRepo.getMultiple(keys);
  }

  update(key: string, value: string) {
    return this._settingsRepo.update(key, value);
  }
}
