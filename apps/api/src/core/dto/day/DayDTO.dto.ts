import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber, IsString } from 'class-validator';

export class DayDTO {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  name: string = null;

  @ApiProperty()
  @IsNumber()
  @IsNotEmpty()
  campusId: number = null;
}
