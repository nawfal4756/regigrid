import { BadRequestException, Injectable } from '@nestjs/common';
import { Admin } from '@prisma/client';
import { CourseSemesterAddDTO, CourseSemesterDTO } from 'src/core';
import { CourseSemesterRepository } from 'src/repositories/course-semester.repository';
import { SemesterRepository } from 'src/repositories/semester.repository';

@Injectable()
export class CourseSemesterService {
  constructor(
    private _courseSemesterRepo: CourseSemesterRepository,
    private _semesterRepo: SemesterRepository,
  ) {}

  async getAll(user: Admin, domainShortForm: string) {
    const courseRegistration = new CourseSemesterDTO();
    const semester = await this._semesterRepo.getActiveSemester();
    courseRegistration.semesterId = semester.id;
    courseRegistration.campusId = user?.campusId;
    courseRegistration.domainId = domainShortForm;
    if (!courseRegistration.semesterId || !courseRegistration.campusId) {
      throw new BadRequestException('Semester or Campus not found');
    }
    console.log(courseRegistration);
    return await this._courseSemesterRepo.getAll(courseRegistration);
  }

  async add(data: CourseSemesterAddDTO, user: Admin) {
    const courseRegistration = new CourseSemesterDTO();
    const semester = await this._semesterRepo.getActiveSemester();
    courseRegistration.semesterId = semester.id;
    courseRegistration.campusId = user.campusId;
    courseRegistration.courseId = data.courseId;
    return await this._courseSemesterRepo.add(courseRegistration);
  }

  async delete(courseCode: string, user: Admin) {
    const courseRegistration = new CourseSemesterDTO();
    const semester = await this._semesterRepo.getActiveSemester();
    courseRegistration.semesterId = semester.id;
    courseRegistration.campusId = user.campusId;
    courseRegistration.courseId = courseCode;
    return await this._courseSemesterRepo.delete(courseRegistration);
  }
}
