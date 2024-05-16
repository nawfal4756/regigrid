import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Req,
  UnauthorizedException,
  UseGuards,
} from '@nestjs/common';
import { ScheduledClassService } from './scheduled-class.service';
import {
  ApiBody,
  ApiOAuth2,
  ApiParam,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { ScheduledClassEntity } from 'src/core/entities/ScheduledClass.entity';
import { ScheduledClassDTO } from 'src/core/dto/scheduledclass/ScheduledClass.dto';
import { AdminAccessGuard } from 'src/auth/utils/AdminAccess.guard';
import { AdminType, UserDTO } from 'src/core';
import { AdminAccess } from 'src/auth/utils/AdminAccess.decorator';
import { Request } from 'express';
import { Admin } from '@prisma/client';

@Controller('scheduled-class')
@UseGuards(AdminAccessGuard)
@AdminAccess([AdminType.AdminRights])
@ApiTags('Scheduled Class')
@ApiOAuth2(['email', 'profile'])
export class ScheduledClassController {
  constructor(private _scheduledClassService: ScheduledClassService) {}

  @Get('day/:dayId')
  @ApiParam({ name: 'dayId', type: Number })
  @ApiResponse({ status: 404, description: 'Scheduled Classes not found' })
  @ApiResponse({ status: 200, type: ScheduledClassEntity })
  async getRoleById(
    @Req() req: Request,
    @Param('dayId', ParseIntPipe) dayId: number,
  ) {
    if (!req.user) {
      throw new UnauthorizedException();
    }
    const user = req.user as UserDTO<Admin>;
    const res = await this._scheduledClassService.getByCampusIdAndDayId(
      user.user.campusId,
      dayId,
    );
    return res.map((item) => new ScheduledClassEntity(item));
  }

  @Post('')
  @ApiBody({ type: ScheduledClassDTO })
  @ApiResponse({ status: 200, type: ScheduledClassEntity })
  async addRole(@Body() data: ScheduledClassDTO) {
    return new ScheduledClassEntity(
      await this._scheduledClassService.add(data),
    );
  }
}
