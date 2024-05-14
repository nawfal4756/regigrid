import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber, IsString } from 'class-validator';

export class SectionDTO {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  name: string = null;

  @ApiProperty()
  @IsNumber()
  @IsNotEmpty()
  courseSemesterId: number = null;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  teacherEmail: string;

  @ApiProperty()
  @IsNumber()
  @IsNotEmpty()
  strength: number = null;

  @ApiProperty()
  @IsNumber()
  @IsNotEmpty()
  availableSeats: number = null;
}
