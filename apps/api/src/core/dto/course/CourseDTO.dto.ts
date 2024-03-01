import { AutoMap } from '@automapper/classes';
import { ApiProperty } from '@nestjs/swagger';
import { CourseCourseTypeEntity } from 'src/core/entities';

export class CourseDTO {
  @ApiProperty()
  @AutoMap()
  code: string = null;

  @ApiProperty()
  @AutoMap()
  name: string = null;

  @ApiProperty()
  @AutoMap()
  description: string = null;

  @ApiProperty()
  @AutoMap()
  creditHours: number = null;

  @ApiProperty()
  @AutoMap()
  labCourseId: string = null;

  @ApiProperty()
  @AutoMap()
  minCreditHours: number = null;

  @ApiProperty()
  @AutoMap()
  courseCourseType?: CourseCourseTypeEntity[] = [];
}
