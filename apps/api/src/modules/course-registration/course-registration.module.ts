import { Module } from '@nestjs/common';
import { CourseRegistrationController } from './course-registration.controller';
import { CourseRegistrationService } from './course-registration.service';
import { SettingsModule } from '../settings/settings.module';

@Module({
  controllers: [CourseRegistrationController],
  providers: [CourseRegistrationService],
  imports: [SettingsModule],
})
export class CourseRegistrationModule {}
