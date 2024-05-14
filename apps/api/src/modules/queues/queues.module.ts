import { Module } from '@nestjs/common';
import { SectionsClashQueueService } from './sections-clash-queue/sections-clash-queue.service';

@Module({
  providers: [SectionsClashQueueService],
})
export class QueuesModule {}
