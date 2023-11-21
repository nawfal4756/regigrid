import { ApiProperty } from '@nestjs/swagger';
import { Exclude } from 'class-transformer';
import { AdminModel, CampusModel, RolesModel } from 'types';

export class AdminEntity implements AdminModel {
  @ApiProperty()
  name: string = null;

  @ApiProperty()
  email: string = null;

  @ApiProperty()
  profilePicture: string = null;

  @ApiProperty()
  roleId: number = null;

  @ApiProperty()
  campusId: number = null;

  @Exclude()
  createdAt: Date;

  @Exclude()
  updatedAt: Date;

  @ApiProperty()
  role: RolesModel = null;

  @ApiProperty()
  campus: CampusModel = null;

  constructor(partial: Partial<AdminEntity>) {
    Object.assign(this, partial);
  }
}
