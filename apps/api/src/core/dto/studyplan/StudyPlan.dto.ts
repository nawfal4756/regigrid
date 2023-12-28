import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber, IsString } from 'class-validator';

export class StudyPlanDTO {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  shortForm: string = null;

  @ApiProperty()
  @IsNumber()
  @IsNotEmpty()
  batchId: number = null;

  @ApiProperty()
  @IsNumber()
  @IsNotEmpty()
  minCreditHours: number = null;
}
