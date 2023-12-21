import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class CourseSemesterAddDTO {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  courseId: string = null;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  domainId: string = null;
}
