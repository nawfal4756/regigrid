import { ApiProperty } from '@nestjs/swagger';
import { $Enums } from '@prisma/client';
import { IsNotEmpty, IsNumber } from 'class-validator';

export class ScheduledClassDTO {
  @ApiProperty()
  @IsNotEmpty()
  type: $Enums.ClassType = null;

  @ApiProperty()
  @IsNumber()
  @IsNotEmpty()
  slotId: number = null;

  @ApiProperty()
  @IsNumber()
  @IsNotEmpty()
  venueId: number = null;

  @ApiProperty()
  @IsNumber()
  @IsNotEmpty()
  sectionId: number = null;
}
