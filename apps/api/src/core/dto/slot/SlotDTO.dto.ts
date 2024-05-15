import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber, IsString } from 'class-validator';

export class SlotDTO {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  name: string = null;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  startTime: string = null;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  endTime: string = null;

  @ApiProperty()
  @IsNumber()
  @IsNotEmpty()
  campusId: number = null;

  @ApiProperty()
  @IsNumber()
  @IsNotEmpty()
  dayId: number = null;
}
