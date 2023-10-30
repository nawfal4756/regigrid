import { Controller, Get, Param, NotFoundException } from '@nestjs/common';
import { StudentService } from './student.service';
import { ApiResponse, ApiTags } from '@nestjs/swagger';
import { Student } from '@prisma/client';

@Controller('student')
@ApiTags('student')
export class StudentController {
  constructor(private studentService: StudentService) {}

  @Get('')
  @ApiResponse({ status: 200, description: 'Records Found' })
  async getAll() {
    return await this.studentService.getAll();
  }

  @Get(':id')
  @ApiResponse({ status: 200, description: 'Record Found' })
  @ApiResponse({ status: 404, description: 'Record not found' })
  async getById(@Param('id') id: string): Promise<Student> {
    const user = await this.studentService.getById(id);
    if (user === null) {
      throw new NotFoundException();
    }
    return user;
  }
}
