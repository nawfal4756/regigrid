import { Body, Controller, Get, Put, UseGuards } from '@nestjs/common';
import { ApiBody, ApiOAuth2, ApiResponse, ApiTags } from '@nestjs/swagger';
import { AdminAccess } from 'src/auth/utils/AdminAccess.decorator';
import { AdminAccessGuard } from 'src/auth/utils/AdminAccess.guard';
import { AdminType, CourseResgistrationSettingsDTO } from 'src/core';
import { SettingsService } from './settings.service';

@Controller('settings')
@UseGuards(AdminAccessGuard)
@AdminAccess([AdminType.AdminRights])
@ApiTags('Settings')
@ApiOAuth2(['email', 'profile'])
export class SettingsController {
  constructor(private _settingsService: SettingsService) {}

  @Get('courseregistration')
  @ApiResponse({ status: 200 })
  async getCourseRegistration() {
    return this._settingsService.getCourseRegistration();
  }

  @Put('courseregistration')
  @ApiResponse({ status: 200 })
  @ApiBody({ type: CourseResgistrationSettingsDTO })
  async updateCourseRegistration(@Body() body: CourseResgistrationSettingsDTO) {
    return this._settingsService.updateCourseRegistration(body.value);
  }

  @Put('courseregistrationlist')
  @ApiResponse({ status: 200 })
  @ApiBody({ type: CourseResgistrationSettingsDTO })
  async updateCourseRegistrationList(
    @Body() body: CourseResgistrationSettingsDTO,
  ) {
    return this._settingsService.updateCourseRegistrationList(body.value);
  }
}
