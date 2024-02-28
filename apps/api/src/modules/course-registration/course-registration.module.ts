import { Module } from '@nestjs/common';
import { CourseRegistrationController } from './course-registration.controller';
import { CourseRegistrationService } from './course-registration.service';
import { AdminModule } from '../admin/admin.module';

@Module({
  controllers: [CourseRegistrationController],
  providers: [CourseRegistrationService],
  imports: [AdminModule],
})
export class CourseRegistrationModule {}
