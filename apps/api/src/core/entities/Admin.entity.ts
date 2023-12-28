import { ApiProperty } from '@nestjs/swagger';
import { Exclude } from 'class-transformer';
import { AdminModel } from 'types';
import { RoleEntity } from './Role.entity';
import { CampusEntity } from './Campus.entity';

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
  role?: RoleEntity = null;

  @ApiProperty()
  campusId: number = null;

  @ApiProperty()
  campus?: CampusEntity = null;

  @Exclude()
  createdAt: Date;

  @Exclude()
  updatedAt: Date;

  constructor(partial: Partial<AdminEntity>) {
    Object.assign(this, partial);
  }
}
