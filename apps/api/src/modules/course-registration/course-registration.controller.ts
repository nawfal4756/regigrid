import { Controller, UseGuards } from '@nestjs/common';
import { ApiOAuth2, ApiTags } from '@nestjs/swagger';
import { AdminAccess } from 'src/auth/utils/AdminAccess.decorator';
import { AdminAccessGuard } from 'src/auth/utils/AdminAccess.guard';
import { AdminType } from 'types';
import { CourseRegistrationService } from './course-registration.service';

@Controller('courseregistration')
@UseGuards(AdminAccessGuard)
@AdminAccess([AdminType.AdminRights])
@ApiTags('Course Registration')
@ApiOAuth2(['email', 'profile'])
export class CourseRegistrationController {
  constructor(private _courseRegistrationService: CourseRegistrationService) {}
}
