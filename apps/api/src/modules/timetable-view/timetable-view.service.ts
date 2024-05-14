import { Injectable } from '@nestjs/common';
import { TimetableViewRepository } from 'src/repositories/timetable-view.repository';

@Injectable()
export class TimetableViewService {
  constructor(private _timetableViewRepo: TimetableViewRepository) {}
}
