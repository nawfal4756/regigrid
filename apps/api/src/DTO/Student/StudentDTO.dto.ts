import { ApiProperty } from '@nestjs/swagger';

export class StudentDTO {
  @ApiProperty()
  rollNumber: string;
  @ApiProperty()
  name: string;
  @ApiProperty()
  email: string;
  @ApiProperty()
  batchId: string;
  @ApiProperty()
  profilePicture: string;
  @ApiProperty()
  cgpa: number;
}
