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
import { SemesterRepository } from './semester.repository';
import { CourseSemesterRepository } from './course-semester.repository';
import { StudyPlanRepository } from './study-plan.repository';
import { StudyPlanCourseRepository } from './study-plan-course.repository';
import { CourseTypeRepository } from './course-type.repository';
import { StudyPlanElectiveRepository } from './study-plan-elective.repository';
import { StudentSemesterRepository } from './student-semester.repository';
import { StudentSemesterCoursesRepository } from './student-semester-courses.repository';
import { SettingsRepository } from './settings.repository';
import { CourseExchangeRepository } from './course-exchange.repository';
import { SectionRepository } from './section.repository';
import { ScheduledClassRepository } from './scheduled-class.repository';
import { SectionsClashRepository } from './sections-clash.repository';
import { TimetableViewRepository } from './timetable-view.repository';

const repositories = [
  AdminRepository,
  BatchRepository,
  CampusRepository,
  CityRepository,
  CourseExchangeRepository,
  CourseRepository,
  CourseSemesterRepository,
  CourseTypeRepository,
  DayRepository,
  DomainRepository,
  SemesterRepository,
  SettingsRepository,
  RolesRepository,
  ScheduledClassRepository,
  SectionRepository,
  SectionsClashRepository,
  SlotRepository,
  StudentSemesterCoursesRepository,
  StudentSemesterRepository,
  StudentRepository,
  StudyPlanRepository,
  StudyPlanCourseRepository,
  StudyPlanElectiveRepository,
  TeacherRepository,
  TimetableViewRepository,
  VenueRepository,
];

@Global()
@Module({
  providers: repositories,
  exports: repositories,
})
export class RepositoriesModule {}
