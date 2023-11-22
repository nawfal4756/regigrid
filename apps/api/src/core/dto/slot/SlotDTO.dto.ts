import { ApiProperty } from '@nestjs/swagger';
import { IsDate, IsNotEmpty, IsNumber, IsString } from 'class-validator';

export class SlotDTO {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  name: string = null;

  @ApiProperty()
  @IsDate()
  @IsNotEmpty()
  startTime: Date = null;

  @ApiProperty()
  @IsDate()
  @IsNotEmpty()
  endTime: Date = null;

  @ApiProperty()
  @IsNumber()
  @IsNotEmpty()
  campusId: number = null;

  @ApiProperty()
  @IsNumber()
  @IsNotEmpty()
  dayId: number = null;
}
