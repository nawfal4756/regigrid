import { InjectQueue } from '@nestjs/bull';
import { Injectable } from '@nestjs/common';
import { Queue } from 'bull';
import { QueueProcessor, QueueProcess } from 'src/core';
import { SectionsClashRepository } from 'src/repositories/sections-clash.repository';

@Injectable()
export class SectionsClashService {
  constructor(
    private _sectionsClashRepo: SectionsClashRepository,
    @InjectQueue(QueueProcessor.ClashCalculationQueue)
    private clashQueue: Queue,
  ) {}

  async getBysectionId(sectionId: number) {
    return await this._sectionsClashRepo.getBysectionId(sectionId);
  }

  async calculateClashes() {
    await this.clashQueue.add(QueueProcess.CalculateClashes);
  }
}
