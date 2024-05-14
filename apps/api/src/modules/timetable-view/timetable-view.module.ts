import { Module } from '@nestjs/common';
import { TimetableViewService } from './timetable-view.service';
import { TimetableViewController } from './timetable-view.controller';

@Module({
  providers: [TimetableViewService],
  controllers: [TimetableViewController]
})
export class TimetableViewModule {}
