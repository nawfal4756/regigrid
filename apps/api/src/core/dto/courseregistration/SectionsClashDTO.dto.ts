import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber, IsBoolean } from 'class-validator';

export class SectionsClashDTO {
  @ApiProperty()
  @IsNumber()
  @IsNotEmpty()
  sectionId1: number = null;

  @ApiProperty()
  @IsNumber()
  @IsNotEmpty()
  sectionId2: number = null;

  @ApiProperty()
  @IsBoolean()
  @IsNotEmpty()
  isClash: boolean = null;
}
