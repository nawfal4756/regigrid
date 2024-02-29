import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class CourseExchangeRecieveDTO {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  key: string = null;
}
