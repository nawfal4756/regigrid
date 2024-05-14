import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Post,
} from '@nestjs/common';
import { ScheduledClassService } from './scheduled-class.service';
import { ApiBody, ApiParam, ApiResponse } from '@nestjs/swagger';
import { ScheduledClassEntity } from 'src/core/entities/ScheduledClass.entity';
import { ScheduledClassDTO } from 'src/core/dto/scheduledclass/ScheduledClass.dto';

@Controller('scheduled-class')
export class ScheduledClassController {
  constructor(private _scheduledClassService: ScheduledClassService) {}

  @Get(':campusId/:dayId')
  @ApiParam({ name: 'Campus ID', type: Number })
  @ApiParam({ name: 'Day ID', type: Number })
  @ApiResponse({ status: 404, description: 'Scheduled Classes not found' })
  @ApiResponse({ status: 200, type: ScheduledClassEntity })
  async getRoleById(
    @Param('campusId', ParseIntPipe) campusId: number,
    @Param('dayId', ParseIntPipe) dayId: number,
  ) {
    const res = await this._scheduledClassService.getByCampusIdAndDayId(
      campusId,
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
