import { Global, Module } from '@nestjs/common';
import { StudentRepository } from './student.repository';
import { AdminRepository } from './admin.repository';
import { TeacherRepository } from './teacher.repository';
import { RolesRepository } from './roles.repository';

const repositories = [
  StudentRepository,
  AdminRepository,
  TeacherRepository,
  RolesRepository,
];

@Global()
@Module({
  providers: repositories,
  exports: repositories,
})
export class RepositoriesModule {}
