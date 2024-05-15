import { Injectable } from '@nestjs/common';
import { SlotDTO } from 'src/core';
import { SlotRepository } from 'src/repositories/slot.repository';

@Injectable()
export class SlotService {
  constructor(private _slotRepo: SlotRepository) {}

  async getById(id: number) {
    return this._slotRepo.getById(id);
  }

  async getAll() {
    return this._slotRepo.getAll();
  }

  async getByCampusIdAndDayId(campusId: number, dayId: number) {
    return this._slotRepo.getByCampusIdAndDayId(campusId, dayId);
  }

  async add(data: SlotDTO) {
    return this._slotRepo.add(data);
  }

  async update(id: number, data: SlotDTO) {
    return this._slotRepo.update(id, data);
  }

  async delete(id: number) {
    const res = await this.getById(id);
    if (!res) return null;
    return this._slotRepo.delete(id);
  }
}
