import { Global, Module } from '@nestjs/common';
import { StudentRepository } from './student.repository';
import { AdminRepository } from './admin.repository';
import { TeacherRepository } from './teacher.repository';
import { RolesRepository } from './roles.repository';
import { CourseRepository } from './course.repository';
import { BatchRepository } from './batch.repository';
import { CampusRepository } from './campus.repository';
import { CityRepository } from './city.repository';
import { DomainRepository } from './domain.repository';
import { DayRepository } from './day.repository';
import { SlotRepository } from './slot.repository';
import { VenueRepository } from './venue.repository';

const repositories = [
  AdminRepository,
  BatchRepository,
  CampusRepository,
  CityRepository,
  CourseRepository,
  DayRepository,
  DomainRepository,
  RolesRepository,
  SlotRepository,
  StudentRepository,
  TeacherRepository,
  VenueRepository,
];

@Global()
@Module({
  providers: repositories,
  exports: repositories,
})
export class RepositoriesModule {}
