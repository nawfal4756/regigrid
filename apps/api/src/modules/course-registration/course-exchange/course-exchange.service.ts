import { Injectable } from '@nestjs/common';
import { Student } from '@prisma/client';
import * as crypto from 'crypto';
import { CourseExchangeAddDTO, CourseExchangeGenerateDTO } from 'src/core';
import { CourseExchangeRepository } from 'src/repositories/course-exchange.repository';

@Injectable()
export class CourseExchangeService {
  constructor(private _courseExchangeRepo: CourseExchangeRepository) {}

  async generateExchangeKey(user: Student, data: CourseExchangeGenerateDTO) {
    const key = this.generateKey();
    const mappedData = new CourseExchangeAddDTO({
      ...data,
      key,
      studentGivingRollNumber: user.rollNumber,
    });
    return await this._courseExchangeRepo.add(mappedData);
  }

  async getExchangeInfo(user: Student, key: string) {
    const exchange = await this._courseExchangeRepo.getByUserAndKey(
      user.rollNumber,
      key,
    );

    if (!exchange) throw new Error('No exchange found with the given key');

    if (exchange.exchangeStatus)
      throw new Error('Exchange has already been completed');

    if (exchange.studentGivingRollNumber === user.rollNumber)
      throw new Error('You cannot exchange your own course');

    return exchange;
  }

  async exchangeCourse(user: Student, key: string) {
    const exchange = await this._courseExchangeRepo.getByUserAndKey(
      user.rollNumber,
      key,
    );

    if (!exchange) throw new Error('No exchange found with the given key');

    if (exchange.exchangeStatus)
      throw new Error('Exchange has already been completed');

    if (exchange.studentGivingRollNumber === user.rollNumber)
      throw new Error('You cannot exchange your own course');

    await this._courseExchangeRepo.exchangeCourse(exchange.id);
  }

  private generateKey() {
    const randomBytes = crypto.randomBytes(128);
    return randomBytes.toString('hex');
  }
}
