import { Injectable } from '@nestjs/common';
import { VenueDTO } from 'src/core';
import { VenueRepository } from 'src/repositories/venue.repository';

@Injectable()
export class VenueService {
  constructor(private _venueRepo: VenueRepository) {}

  async getById(id: number) {
    return this._venueRepo.getById(id);
  }

  async getByCampusId(campusId: number) {
    return this._venueRepo.getByCampusId(campusId);
  }

  async getAll() {
    return this._venueRepo.getAll();
  }

  async add(data: VenueDTO) {
    return this._venueRepo.add(data);
  }

  async update(id: number, data: VenueDTO) {
    return this._venueRepo.update(id, data);
  }

  async delete(id: number) {
    const res = await this.getById(id);
    if (!res) return null;
    return this._venueRepo.delete(id);
  }
}
