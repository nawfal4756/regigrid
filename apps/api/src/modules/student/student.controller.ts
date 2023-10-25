import { Controller, Get, Param } from '@nestjs/common';
import { StudentService } from './student.service';
import { ApiTags } from '@nestjs/swagger';

@Controller('student')
@ApiTags('student')
export class StudentController {
  constructor(private studentService: StudentService) {}

  @Get('')
  async getAll() {
    return await this.studentService.getAll();
  }

  @Get(':id')
  async getById(@Param('id') id: string) {
    return await this.studentService.getById(id);
  }
}
