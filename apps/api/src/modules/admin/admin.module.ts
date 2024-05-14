import { Module } from '@nestjs/common';
import { RolesService } from './roles/roles.service';
import { RolesController } from './roles/roles.controller';
import { AdminController } from './admin/admin.controller';
import { AdminService } from './admin/admin.service';
import { BatchController } from './batch/batch.controller';
import { BatchService } from './batch/batch.service';
import { CampusService } from './campus/campus.service';
import { CityService } from './city/city.service';
import { CourseService } from './course/course.service';
import { DayService } from './day/day.service';
import { DomainService } from './domain/domain.service';
import { SlotService } from './slot/slot.service';
import { VenueService } from './venue/venue.service';
import { CampusController } from './campus/campus.controller';
import { CityController } from './city/city.controller';
import { CourseController } from './course/course.controller';
import { DayController } from './day/day.controller';
import { DomainController } from './domain/domain.controller';
import { SlotController } from './slot/slot.controller';
import { VenueController } from './venue/venue.controller';
import { SemesterController } from './semester/semester.controller';
import { SemesterService } from './semester/semester.service';
import { CourseSemesterService } from './course-semester/course-semester.service';
import { CourseSemesterController } from './course-semester/course-semester.controller';
import { StudyPlanController } from './study-plan/study-plan.controller';
import { StudyPlanService } from './study-plan/study-plan.service';
import { StudyPlanCourseService } from './study-plan-course/study-plan-course.service';
import { StudyPlanCourseController } from './study-plan-course/study-plan-course.controller';
import { CourseTypeService } from './course-type/course-type.service';
import { CourseTypeController } from './course-type/course-type.controller';
import { StudyPlanElectiveController } from './study-plan-elective/study-plan-elective.controller';
import { StudyPlanElectiveService } from './study-plan-elective/study-plan-elective.service';
import { SettingsService } from './settings/settings.service';
import { SettingsController } from './settings/settings.controller';
import { SectionService } from './section/section.service';
import { SectionController } from './section/section.controller';
import { ScheduledClassController } from './scheduled-class/scheduled-class.controller';
import { ScheduledClassService } from './scheduled-class/scheduled-class.service';
import { SectionsClashService } from './sections-clash/sections-clash.service';
import { BullModule } from '@nestjs/bull';
import { QueueProcessor } from 'src/core';

@Module({
  imports: [
    BullModule.registerQueue({
      configKey: 'queue',
      name: QueueProcessor.ClashCalculationQueue,
    }),
  ],
  providers: [
    RolesService,
    AdminService,
    BatchService,
    CampusService,
    CityService,
    CourseService,
    DayService,
    DomainService,
    SlotService,
    VenueService,
    SemesterService,
    SettingsService,
    CourseSemesterService,
    StudyPlanService,
    StudyPlanCourseService,
    CourseTypeService,
    StudyPlanElectiveService,
    SectionService,
    ScheduledClassService,
    SectionsClashService,
  ],
  controllers: [
    RolesController,
    AdminController,
    BatchController,
    CampusController,
    CityController,
    CourseController,
    DayController,
    DomainController,
    SlotController,
    VenueController,
    SemesterController,
    SettingsController,
    CourseSemesterController,
    StudyPlanController,
    StudyPlanCourseController,
    CourseTypeController,
    StudyPlanElectiveController,
    SectionController,
    ScheduledClassController,
  ],
  exports: [SettingsService],
})
export class AdminModule {}
