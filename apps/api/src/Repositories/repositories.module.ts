import { Global, Module } from '@nestjs/common';
import { StudentRepository } from './student.repository';
import { AdminRepository } from './admin.repository';
import { TeacherRepository } from './teacher.repository';

const repositories = [StudentRepository, AdminRepository, TeacherRepository];

@Global()
@Module({
  providers: repositories,
  exports: repositories,
})
export class RepositoriesModule {}
