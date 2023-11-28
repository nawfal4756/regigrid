import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber, IsString } from 'class-validator';

export class VenueDTO {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  name: string = null;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  building: string = null;

  @ApiProperty()
  @IsNumber()
  @IsNotEmpty()
  capacity: number = null;

  @ApiProperty()
  @IsNumber()
  @IsNotEmpty()
  campusId: number = null;
}
