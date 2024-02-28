import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean, IsNotEmpty } from 'class-validator';

export class CourseResgistrationSettingsDTO {
  @ApiProperty()
  @IsBoolean()
  @IsNotEmpty()
  value: boolean;
}
