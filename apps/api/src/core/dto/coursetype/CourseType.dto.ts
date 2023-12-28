import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class CourseTypeDTO {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  name: string = null;
}
