import { Module } from '@nestjs/common';
import { RolesService } from './roles/roles.service';
import { RolesController } from './roles/roles.controller';
import { AdminController } from './admin/admin.controller';
import { AdminService } from './admin/admin.service';

@Module({
  providers: [RolesService, AdminService],
  controllers: [RolesController, AdminController],
})
export class AdminModule {}
