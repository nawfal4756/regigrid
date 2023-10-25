import { Module } from '@nestjs/common';
import { StudentRepository } from './student.repository';
import { StudentController } from './student.controller';
import { StudentService } from './student.service';
import { PrismaModule } from 'src/utils/prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  providers: [StudentRepository, StudentService],
  controllers: [StudentController],
})
export class StudentModule {}
