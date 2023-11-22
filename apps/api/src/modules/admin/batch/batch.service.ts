import { Injectable } from '@nestjs/common';
import { BatchDTO } from 'src/core';
import { BatchRepository } from 'src/repositories/batch.repository';

@Injectable()
export class BatchService {
  constructor(private _batchRepo: BatchRepository) {}

  async getById(id: number) {
    return await this._batchRepo.getById(id);
  }

  async getAll() {
    return await this._batchRepo.getAll();
  }

  async add(data: BatchDTO) {
    return await this._batchRepo.add(data);
  }

  async update(id: number, data: BatchDTO) {
    return await this._batchRepo.update(id, data);
  }

  async delete(id: number) {
    const res = this.getById(id);
    if (!res) return null;
    return await this._batchRepo.delete(id);
  }
}
