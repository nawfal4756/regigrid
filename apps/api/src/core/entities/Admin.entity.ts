import { ApiProperty } from '@nestjs/swagger';
import { Exclude } from 'class-transformer';
import { RoleEntity } from './Role.entity';
import { CampusEntity } from './Campus.entity';
import { Admin } from '@prisma/client';

export class AdminEntity implements Admin {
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
