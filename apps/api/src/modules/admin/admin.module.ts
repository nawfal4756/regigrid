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

@Module({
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
  ],
})
export class AdminModule {}
