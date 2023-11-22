import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class DomainDTO {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  shortForm: string = null;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  name: string = null;
}
