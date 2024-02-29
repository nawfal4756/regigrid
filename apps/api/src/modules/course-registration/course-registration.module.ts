import { Module } from '@nestjs/common';
import { CourseRegistrationController } from './course-registration.controller';
import { CourseRegistrationService } from './course-registration.service';
import { AdminModule } from '../admin/admin.module';
import { CourseExchangeController } from './course-exchange/course-exchange.controller';
import { CourseExchangeService } from './course-exchange/course-exchange.service';

@Module({
  controllers: [CourseRegistrationController, CourseExchangeController],
  providers: [CourseRegistrationService, CourseExchangeService],
  imports: [AdminModule],
})
export class CourseRegistrationModule {}
