import { Injectable } from '@nestjs/common';
import { TimetableViewRepository } from 'src/repositories/timetable-view.repository';

@Injectable()
export class TimetableViewService {
  constructor(private _timetableViewRepo: TimetableViewRepository) {}

  async getStudentTimetableByRollNumber(studentRollNumber: string) {
    return await this._timetableViewRepo.getStudentTimetableByRollNumber(
      studentRollNumber,
    );
  }
}
