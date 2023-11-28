import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber, IsString } from 'class-validator';

export class CampusDTO {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  name: string = null;

  @ApiProperty()
  @IsNumber()
  @IsNotEmpty()
  cityId: number = null;
}
