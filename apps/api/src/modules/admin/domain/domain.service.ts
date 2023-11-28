import { Injectable } from '@nestjs/common';
import { DomainDTO } from 'src/core';
import { DomainRepository } from 'src/repositories/domain.repository';

@Injectable()
export class DomainService {
  constructor(private _domainRepo: DomainRepository) {}

  async getById(shortForm: string) {
    return await this._domainRepo.getById(shortForm);
  }

  async getAll() {
    return await this._domainRepo.getAll();
  }

  async add(data: DomainDTO) {
    return await this._domainRepo.add(data);
  }

  async update(shortForm: string, data: DomainDTO) {
    return await this._domainRepo.update(shortForm, data);
  }

  async delete(shortForm: string) {
    const res = await this.getById(shortForm);
    if (!res) return null;
    return await this._domainRepo.delete(shortForm);
  }
}
