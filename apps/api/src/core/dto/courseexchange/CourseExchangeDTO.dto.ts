import { AutoMap } from '@automapper/classes';
import { ApiProperty } from '@nestjs/swagger';
import { CourseEntity } from 'src/core/entities';

export class CourseExchangeDTO {
  @ApiProperty()
  @AutoMap()
  id: number = null;

  @ApiProperty()
  @AutoMap()
  studentGivingRollNumber: string = null;

  @ApiProperty()
  @AutoMap()
  studentTakingRollNumber: string = null;

  @ApiProperty()
  @AutoMap()
  givingCourse: CourseEntity = null;

  @ApiProperty()
  @AutoMap()
  takingCourseCode: string = null;

  @ApiProperty()
  @AutoMap()
  takingCourse: CourseEntity = null;

  @ApiProperty()
  @AutoMap()
  key: string = null;

  @ApiProperty()
  @AutoMap()
  exchangeStatus: boolean = null;
}
